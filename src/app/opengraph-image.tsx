import { OG_ALT, OG_VARIANTS, renderOgJpeg } from "@/lib/og/render";

export function generateImageMetadata() {
  return [
    { id: "landscape", size: OG_VARIANTS.landscape, alt: OG_ALT, contentType: "image/jpeg" },
    { id: "portrait", size: OG_VARIANTS.portrait, alt: OG_ALT, contentType: "image/jpeg" },
  ];
}

export default async function Image({ id }: { id: Promise<string> }) {
  const variant = (await id) === "portrait" ? "portrait" : "landscape";
  return renderOgJpeg(variant);
}
