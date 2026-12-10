import type { ImgHTMLAttributes } from "react";

type ResponsiveImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet"
> & {
  /** Caminho do fallback compatível com todos os navegadores. */
  src: string;
  /** Versão otimizada em WebP. */
  webpSrc?: string;
  /** Versão otimizada em AVIF. */
  avifSrc?: string;
};

export function ResponsiveImage({
  src,
  webpSrc,
  avifSrc,
  alt,
  loading = "lazy",
  decoding = "async",
  ...imgProps
}: ResponsiveImageProps) {
  return (
    <picture>
      {avifSrc ? <source srcSet={avifSrc} type="image/avif" /> : null}
      {webpSrc ? <source srcSet={webpSrc} type="image/webp" /> : null}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        {...imgProps}
      />
    </picture>
  );
}
