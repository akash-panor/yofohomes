import { OG_ALT, OG_VARIANTS, renderOgJpeg } from "@/lib/og/render";

export const alt = OG_ALT;
export const size = OG_VARIANTS.twitter;
export const contentType = "image/jpeg";

export default function Image() {
  return renderOgJpeg("twitter");
}
