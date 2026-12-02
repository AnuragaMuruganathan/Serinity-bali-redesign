export type ResponsiveImageData = {
  src: string;
  avif: string;
  webp: string;
  width: number;
  height: number;
};

function defineImage(
  name: string,
  hash: string,
  sourceWidth: number,
  sourceHeight: number,
  widths: number[],
): ResponsiveImageData {
  const fallbackWidth = 768;
  const srcSet = (format: "avif" | "webp", selectedWidths = widths) =>
    selectedWidths
      .map((width) => `/images/generated/${name}-${width}-${hash}.${format} ${width}w`)
      .join(", ");

  return {
    src: `/images/generated/${name}-${fallbackWidth}-${hash}.webp`,
    avif: srcSet("avif"),
    webp: srcSet("webp", [480, 768]),
    width: fallbackWidth,
    height: Math.round((sourceHeight / sourceWidth) * fallbackWidth),
  };
}

export const siteImages = {
  hero: defineImage("promo-02", "f067d682", 1600, 1067, [480, 768, 1200, 1600]),
  story: defineImage("story-01", "13ceef7d", 1600, 902, [480, 768, 1200]),
  stay: defineImage("stay-01", "e1dcf660", 1600, 774, [480, 768]),
  hostel: defineImage("hostel-02", "f7953344", 1600, 1200, [480, 768]),
  yoga: defineImage("yoga-01", "71bd2418", 1600, 1068, [480, 768, 1200]),
  food: defineImage("food-05", "d5669129", 1600, 1069, [480, 768, 1200]),
  spa: defineImage("spa-01", "09926c39", 1600, 756, [480, 768, 1200]),
  garden: defineImage("hero-01", "a7f2a226", 1600, 900, [480, 768, 1200, 1600]),
  welcome: defineImage("welcome-team", "240d657d", 1600, 800, [480, 768, 1200, 1600]),
};
