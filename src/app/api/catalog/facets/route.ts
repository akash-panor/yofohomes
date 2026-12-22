import { connection } from "next/server";
import { getFacets, catalogResponse } from "@/lib/catalog";
import { parseHandlerParams } from "@/lib/catalog-query";

// Filter previews: total, counts and bounds without cards. Read-only.
// Request-time only.
export async function GET(request: Request) {
  await connection();
  const parsed = parseHandlerParams(new URL(request.url).searchParams, "facets");
  if (!parsed.ok) return catalogResponse({ ok: false, error: "invalid", issues: parsed.issues });
  return catalogResponse(await getFacets(parsed.filters, request.signal));
}
