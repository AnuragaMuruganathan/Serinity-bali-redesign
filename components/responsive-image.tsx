import type { ResponsiveImageData } from "@/lib/images";

type ResponsiveImageProps = {
  image: ResponsiveImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
};

export function ResponsiveImage({ image, alt, sizes, priority = false }: ResponsiveImageProps) {
  return (
    <picture className="responsive-picture">
      <source type="image/avif" srcSet={image.avif} sizes={sizes} />
      <source type="image/webp" srcSet={image.webp} sizes={sizes} />
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
