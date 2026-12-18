import Image, { type ImageProps } from "next/image";
import { imageSizes } from "@/lib/image-sizes";

type Props = Omit<ImageProps, "width" | "height" | "src"> & { src: string };

// next/image wrapper for files in public/media. Dimensions come from the generated
// image-sizes map (scripts/gen-image-sizes.sh); layout is still driven by the site CSS.
export function SiteImage({ src, alt, sizes = "(max-width: 900px) 100vw, 50vw", ...rest }: Props) {
  const dims = imageSizes[src];
  // Remote (admin-hosted) images have no generated size; layout is CSS-driven anyway.
  if (!dims && !/^https?:\/\//.test(src))
    throw new Error(`No dimensions for ${src}. Run scripts/gen-image-sizes.sh`);
  const [w, h] = dims ?? [1600, 1000];
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} {...rest} />;
}
