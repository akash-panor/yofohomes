// Server-only. Credentials for the admin API, which runs as a private Cloud
// Run service: every request needs a Google ID token whose audience is the
// API's URL, sent as `Authorization: Bearer <token>`.
//
// Where the token comes from (API_AUTH, or picked from what is set):
// - "vercel": keyless. The deployment's Vercel OIDC token is exchanged at
//   Google STS through Workload Identity Federation, and the federated token
//   asks IAM Credentials for an ID token of GCP_SERVICE_ACCOUNT_EMAIL.
//   Needs GCP_PROJECT_NUMBER, GCP_WORKLOAD_IDENTITY_POOL_ID,
//   GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID and GCP_SERVICE_ACCOUNT_EMAIL.
// - "key": a service account key (GCP_SERVICE_ACCOUNT_KEY, the JSON file's
//   text, raw or base64) signs a JWT that Google swaps for an ID token.
//   For hosts without OIDC; prefer "vercel" on Vercel.
// - "none": no header (local dev against a local API).
//
// Tokens are cached in memory per audience until five minutes before they
// expire, so a warm function makes about one exchange an hour.

import { createSign } from "node:crypto";
import { getVercelOidcToken } from "@vercel/oidc";

type Env = Readonly<Record<string, string | undefined>>;
type Mode = "vercel" | "key" | "none";

const REFRESH_MARGIN_MS = 5 * 60_000;
const TIMEOUT_MS = 8000;

export function authMode(env: Env = process.env): Mode {
  const set = env.API_AUTH?.trim().toLowerCase();
  if (set === "vercel" || set === "key" || set === "none") return set;
  if (env.GCP_SERVICE_ACCOUNT_KEY) return "key";
  if (env.GCP_WORKLOAD_IDENTITY_POOL_ID) return "vercel";
  return "none";
}

function need(env: Env, ...names: string[]): string[] {
  const missing = names.filter((n) => !env[n]?.trim());
  if (missing.length) throw new Error(`API auth: set ${missing.join(", ")}`);
  return names.map((n) => env[n]!.trim());
}

const b64url = (v: string | Buffer) => Buffer.from(v).toString("base64url");

/** `exp` of a JWT in milliseconds, or 0 when unreadable. */
function expiryOf(jwt: string): number {
  try {
    const { exp } = JSON.parse(Buffer.from(jwt.split(".")[1] ?? "", "base64url").toString());
    return typeof exp === "number" ? exp * 1000 : 0;
  } catch {
    return 0;
  }
}

async function post(url: string, init: RequestInit, what: string): Promise<Record<string, unknown>> {
  const res = await fetch(url, { ...init, method: "POST", cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = (body as { error_description?: string; error?: { message?: string } | string }).error_description
      ?? (typeof (body as { error?: unknown }).error === "object"
        ? (body as { error: { message?: string } }).error.message
        : (body as { error?: string }).error);
    throw new Error(`${what} failed (HTTP ${res.status})${detail ? `: ${detail}` : ""}`);
  }
  return body as Record<string, unknown>;
}

/** Vercel OIDC -> Google STS federated token -> ID token of the service account. */
async function viaVercel(audience: string, env: Env): Promise<string> {
  const [project, pool, provider, account] = need(
    env,
    "GCP_PROJECT_NUMBER",
    "GCP_WORKLOAD_IDENTITY_POOL_ID",
    "GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID",
    "GCP_SERVICE_ACCOUNT_EMAIL",
  );
  const sts = await post(
    "https://sts.googleapis.com/v1/token",
    {
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
        audience: `//iam.googleapis.com/projects/${project}/locations/global/workloadIdentityPools/${pool}/providers/${provider}`,
        scope: "https://www.googleapis.com/auth/cloud-platform",
        requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
        subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
        subjectToken: await getVercelOidcToken(),
      }),
    },
    "Google STS token exchange",
  );
  const id = await post(
    `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${encodeURIComponent(account)}:generateIdToken`,
    {
      headers: { "content-type": "application/json", authorization: `Bearer ${String(sts.access_token)}` },
      body: JSON.stringify({ audience, includeEmail: true }),
    },
    "IAM generateIdToken",
  );
  return String(id.token);
}

interface ServiceAccountKey {
  client_email: string;
  private_key: string;
  private_key_id?: string;
  token_uri?: string;
}

export function parseKey(raw: string): ServiceAccountKey {
  const text = raw.trim().startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
  const key = JSON.parse(text) as ServiceAccountKey;
  if (!key.client_email || !key.private_key) throw new Error("GCP_SERVICE_ACCOUNT_KEY is not a service account key");
  return key;
}

/** The signed JWT-bearer assertion that asks Google for an ID token. */
export function keyAssertion(key: ServiceAccountKey, audience: string, nowSec: number): string {
  const tokenUri = key.token_uri || "https://oauth2.googleapis.com/token";
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT", ...(key.private_key_id && { kid: key.private_key_id }) }));
  const claims = b64url(
    JSON.stringify({
      iss: key.client_email,
      sub: key.client_email,
      aud: tokenUri,
      iat: nowSec,
      exp: nowSec + 3600,
      target_audience: audience,
    }),
  );
  const signature = createSign("RSA-SHA256").update(`${header}.${claims}`).sign(key.private_key);
  return `${header}.${claims}.${b64url(signature)}`;
}

async function viaKey(audience: string, env: Env): Promise<string> {
  const [raw] = need(env, "GCP_SERVICE_ACCOUNT_KEY");
  const key = parseKey(raw);
  const body = await post(
    key.token_uri || "https://oauth2.googleapis.com/token",
    {
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: keyAssertion(key, audience, Math.floor(Date.now() / 1000)),
      }),
    },
    "Google ID token request",
  );
  return String(body.id_token);
}

const cache = new Map<string, { token: string; expires: number }>();
const pending = new Map<string, Promise<string>>();

async function idToken(audience: string, mode: Exclude<Mode, "none">, env: Env): Promise<string> {
  const hit = cache.get(audience);
  if (hit && hit.expires - REFRESH_MARGIN_MS > Date.now()) return hit.token;
  let job = pending.get(audience);
  if (!job) {
    job = (mode === "vercel" ? viaVercel(audience, env) : viaKey(audience, env))
      .then((token) => {
        cache.set(audience, { token, expires: expiryOf(token) || Date.now() + 30 * 60_000 });
        return token;
      })
      .finally(() => pending.delete(audience));
    pending.set(audience, job);
  }
  return job;
}

/** Headers for a request to the admin API at `base`; empty when no auth is configured. */
export async function apiAuthHeaders(base: string, env: Env = process.env): Promise<Record<string, string>> {
  const mode = authMode(env);
  if (mode === "none") return {};
  const audience = env.API_AUDIENCE?.trim() || base;
  return { authorization: `Bearer ${await idToken(audience, mode, env)}` };
}
