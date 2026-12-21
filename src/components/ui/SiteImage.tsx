import Image, { type ImageProps } from "next/image";
import { IMAGE_MANIFEST, type SiteImageName } from "@/lib/images";

type SiteImageProps = Omit<ImageProps, "alt" | "height" | "src" | "width"> & {
  alt?: string;
  decorative?: boolean;
  name: SiteImageName;
};

export function SiteImage({ alt, decorative = false, name, ...props }: SiteImageProps) {
  const image = IMAGE_MANIFEST[name];
  const dimensions = props.fill ? {} : { height: image.height, width: image.width };

  return (
    <Image
      {...props}
      {...dimensions}
      alt={decorative ? "" : (alt ?? image.alt)}
      aria-hidden={decorative || undefined}
      src={image.src}
    />
  );
}
