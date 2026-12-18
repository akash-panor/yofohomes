import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

// ponytail: Latin+INR font subsets in src/lib/og/assets/; re-subset from public/fonts if non-Latin glyphs are added.
const ASSETS_DIR = join(process.cwd(), "src/lib/og/assets");

const [heroBgBuf, aptosNarrow, aptosSemibold, aptosLightItalic] = await Promise.all([
  readFile(join(ASSETS_DIR, "hero-bg.jpg")),
  readFile(join(ASSETS_DIR, "aptos-narrow.ttf")),
  readFile(join(ASSETS_DIR, "aptos-semibold.ttf")),
  readFile(join(ASSETS_DIR, "aptos-light-italic.ttf")),
]);

const heroBgSrc = `data:image/jpeg;base64,${heroBgBuf.toString("base64")}`;

export const OG_ALT = "YoFo Homes — Assured rent. A deposit that earns.";

export const OG_VARIANTS = {
  landscape: { width: 1200, height: 630 },
  twitter: { width: 1200, height: 600 },
  portrait: { width: 900, height: 1200 },
} as const;

export type OgVariant = keyof typeof OG_VARIANTS;

type VariantSpec = {
  bg: { width: number; height: number; left: number; top: number };
  padding: string;
  maxWidth: number;
  logoSize: number;
  brandTitleSize: number;
  brandSubSize: number;
  brandGap: number;
  heroMarginTop: number;
  headlineSize: number;
  promiseSize: number;
  promiseMaxWidth: number;
  promiseMarginTop: number;
  pillsDirection: "row" | "column";
  pillsMarginTop: number;
  pillsGap: number;
  pillPadding: string;
  pillNumSize: number;
  pillLabelSize: number;
  pillGap: number;
  taglineSize: number;
  taglineMaxWidth: number;
  taglineMarginTop: number;
};

const VARIANT_SPECS: Record<OgVariant, VariantSpec> = {
  landscape: {
    bg: { width: 1200, height: 634, left: 0, top: -2 },
    padding: "42px 56px 42px 56px",
    maxWidth: 640,
    logoSize: 38,
    brandTitleSize: 22,
    brandSubSize: 11,
    brandGap: 13,
    heroMarginTop: 32,
    headlineSize: 64,
    promiseSize: 25,
    promiseMaxWidth: 530,
    promiseMarginTop: 20,
    pillsDirection: "row",
    pillsMarginTop: 26,
    pillsGap: 10,
    pillPadding: "10px 18px",
    pillNumSize: 18,
    pillLabelSize: 14,
    pillGap: 9,
    taglineSize: 19,
    taglineMaxWidth: 500,
    taglineMarginTop: 24,
  },
  twitter: {
    bg: { width: 1200, height: 634, left: 0, top: -17 },
    padding: "36px 56px 38px 56px",
    maxWidth: 640,
    logoSize: 36,
    brandTitleSize: 21,
    brandSubSize: 10.5,
    brandGap: 12,
    heroMarginTop: 26,
    headlineSize: 60,
    promiseSize: 24,
    promiseMaxWidth: 530,
    promiseMarginTop: 18,
    pillsDirection: "row",
    pillsMarginTop: 22,
    pillsGap: 10,
    pillPadding: "9px 17px",
    pillNumSize: 17,
    pillLabelSize: 13.5,
    pillGap: 9,
    taglineSize: 18,
    taglineMaxWidth: 500,
    taglineMarginTop: 20,
  },
  portrait: {
    bg: { width: 2270, height: 1200, left: -760, top: 0 },
    padding: "64px 56px 72px 56px",
    maxWidth: 740,
    logoSize: 52,
    brandTitleSize: 28,
    brandSubSize: 13.5,
    brandGap: 16,
    heroMarginTop: 100,
    headlineSize: 74,
    promiseSize: 33,
    promiseMaxWidth: 580,
    promiseMarginTop: 32,
    pillsDirection: "column",
    pillsMarginTop: 38,
    pillsGap: 18,
    pillPadding: "16px 28px",
    pillNumSize: 26,
    pillLabelSize: 20,
    pillGap: 12,
    taglineSize: 25,
    taglineMaxWidth: 600,
    taglineMarginTop: 38,
  },
};

type PromiseToken = { text: string; highlight?: boolean; suffix?: string };

const PROMISE_TOKENS: PromiseToken[] = [
  { text: "Guaranteed", highlight: true },
  { text: "rent", highlight: true, suffix: "," },
  { text: "even" },
  { text: "in" },
  { text: "vacancy," },
  { text: "plus" },
  { text: "a" },
  { text: "3-month", highlight: true },
  { text: "upfront", highlight: true },
  { text: "deposit", highlight: true },
  { text: "paid" },
  { text: "to" },
  { text: "you" },
  { text: "on" },
  { text: "signing." },
];

const PROOF_PILLS = [
  { stat: "100%", label: "vacancy risk absorbed*" },
  { stat: "10%", label: "flat, transparent fee" },
  { stat: "1.67%", label: "monthly deposit earnings" },
] as const;

function OgLogo({ size }: { size: number }) {
  const height = Math.round(size * (136 / 120));
  return (
    <svg width={size} height={height} viewBox="0 0 120 136" fill="none">
      <path
        d="M5 41.5 L60 4.5 L115 41.5 V120.5 Q115 131.5 104 131.5 H16 Q5 131.5 5 120.5 Z"
        stroke="#C8A563"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M20 48.5 L54 26.5 M66 26.5 L100 48.5 M16 123 H104"
        stroke="#f5f1e8"
        strokeOpacity={0.55}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M60 14.5 V65.5 L37 97.5 M60 65.5 L83 97.5 M27 49.5 V117.5 M27 66.5 H46 M27 83.5 H46 M93 49.5 V117.5"
        stroke="#f5f1e8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="109" r="10" stroke="#C8A563" strokeWidth="3" />
    </svg>
  );
}

function HeroOgCard({ variant }: { variant: OgVariant }) {
  const { width, height } = OG_VARIANTS[variant];
  const s = VARIANT_SPECS[variant];

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        backgroundColor: "#12100c",
        color: "#f5f1e8",
        fontFamily: "Aptos Narrow",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Satori ImageResponse requires raw <img> */}
      <img
        src={heroBgSrc}
        alt=""
        width={s.bg.width}
        height={s.bg.height}
        style={{
          position: "absolute",
          left: s.bg.left,
          top: s.bg.top,
          width: s.bg.width,
          height: s.bg.height,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(100deg, rgba(14,12,9,0.72) 0%, rgba(14,12,9,0.38) 50%, rgba(14,12,9,0.04) 76%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(180deg, rgba(14,12,9,0.48) 0%, rgba(14,12,9,0.16) 36%, rgba(14,12,9,0.68) 100%)",
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: s.padding,
        }}
      >
        {/* Top-left brand lockup */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: s.brandGap,
          }}
        >
          <OgLogo size={s.logoSize} />
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontFamily: "Aptos Narrow",
                fontWeight: 400,
                fontSize: s.brandTitleSize,
                lineHeight: 1.05,
                letterSpacing: "0.01em",
                color: "#f5f1e8",
              }}
            >
              YoFo Homes
            </span>
            <span
              style={{
                fontFamily: "Aptos",
                fontWeight: 600,
                fontSize: s.brandSubSize,
                lineHeight: 1.1,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#d4ac61",
              }}
            >
              YOUR OWN FREEDOM
            </span>
          </div>
        </div>

        {/* Hero copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            maxWidth: s.maxWidth,
            marginTop: s.heroMarginTop,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Aptos Narrow",
              fontWeight: 400,
              fontSize: s.headlineSize,
              lineHeight: 1.04,
              letterSpacing: "-0.015em",
              color: "#f5f1e8",
            }}
          >
            <span>Assured rent.</span>
            <span>A deposit that earns.</span>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              columnGap: Math.round(s.promiseSize * 0.27),
              rowGap: Math.round(s.promiseSize * 0.16),
              maxWidth: s.promiseMaxWidth,
              marginTop: s.promiseMarginTop,
              fontFamily: "Aptos Narrow",
              fontWeight: 400,
              fontSize: s.promiseSize,
              lineHeight: 1.28,
              color: "#faf8f3",
            }}
          >
            {PROMISE_TOKENS.map((tok, idx) => (
              <div key={idx} style={{ display: "flex", flexDirection: "row", alignItems: "baseline" }}>
                <span
                  style={
                    tok.highlight
                      ? { color: "#e6c278", fontFamily: "Aptos", fontWeight: 600 }
                      : undefined
                  }
                >
                  {tok.text}
                </span>
                {tok.suffix ? <span>{tok.suffix}</span> : null}
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: s.pillsDirection,
              flexWrap: s.pillsDirection === "row" ? "wrap" : "nowrap",
              alignItems: s.pillsDirection === "column" ? "flex-start" : "center",
              gap: s.pillsGap,
              marginTop: s.pillsMarginTop,
              maxWidth: s.maxWidth,
            }}
          >
            {PROOF_PILLS.map((pill) => (
              <div
                key={pill.stat}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: s.pillGap,
                  padding: s.pillPadding,
                  borderRadius: 999,
                  border: "1px solid rgba(245, 241, 232, 0.32)",
                  backgroundColor: "rgba(18, 16, 12, 0.56)",
                }}
              >
                <span
                  style={{
                    fontFamily: "Aptos Narrow",
                    fontWeight: 400,
                    fontSize: s.pillNumSize,
                    lineHeight: 1,
                    color: "#d4ac61",
                  }}
                >
                  {pill.stat}
                </span>
                <span
                  style={{
                    fontFamily: "Aptos",
                    fontWeight: 600,
                    fontSize: s.pillLabelSize,
                    lineHeight: 1.1,
                    letterSpacing: "0.02em",
                    color: "rgba(245, 241, 232, 0.9)",
                  }}
                >
                  {pill.label}
                </span>
              </div>
            ))}
          </div>

          <p
            style={{
              display: "block",
              margin: 0,
              maxWidth: s.taglineMaxWidth,
              marginTop: s.taglineMarginTop,
              fontFamily: "Aptos",
              fontWeight: 300,
              fontStyle: "italic",
              fontSize: s.taglineSize,
              lineHeight: 1.5,
              color: "rgba(245, 241, 232, 0.86)",
            }}
          >
            YoFo manages everything: tenant, rent, maintenance, compliance.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Render a Hero OG card variant as a mozjpeg-compressed JPEG response. */
export async function renderOgJpeg(variant: OgVariant): Promise<Response> {
  const { width, height } = OG_VARIANTS[variant];
  const png = new ImageResponse(<HeroOgCard variant={variant} />, {
    width,
    height,
    fonts: [
      { name: "Aptos Narrow", data: aptosNarrow, weight: 400, style: "normal" },
      { name: "Aptos", data: aptosSemibold, weight: 600, style: "normal" },
      { name: "Aptos", data: aptosLightItalic, weight: 300, style: "italic" },
    ],
  });
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg" },
  });
}
