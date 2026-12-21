import Image, { type ImageProps } from "next/image";
import { IMAGE_MANIFEST, type SiteImageName } from "@/lib/images";

type SiteImageProps = Omit<ImageProps, "alt" | "height" | "src" | "width"> & {
  alt?: string;
  decorative?: boolean;
  name: SiteImageName;
};

export function SiteImage({ alt, decorative = false, name, ...props }: SiteImageProps) {
  const image = IMAGE_MANIFEST[name];

  return (
    <Image
      {...props}
      alt={decorative ? "" : (alt ?? image.alt)}
      aria-hidden={decorative || undefined}
      height={image.height}
      src={image.src}
      width={image.width}
    />
  );
}
