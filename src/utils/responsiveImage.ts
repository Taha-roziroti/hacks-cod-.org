const RASTER_EXT = /\.(png|jpe?g|webp)$/i;

/** Masters are 1920 / 2560 / 3840 only — never serve the old sub-960 crops. */
export const HQ_IMAGE_WIDTHS = [1920, 2560, 3840] as const;
export const CARD_IMAGE_WIDTHS = HQ_IMAGE_WIDTHS;
export const CARD_IMAGE_SIZES = '(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw';
export const HERO_IMAGE_WIDTHS = HQ_IMAGE_WIDTHS;
export const HERO_IMAGE_SIZES = '(min-width: 1024px) 50vw, 100vw';
export const THUMB_IMAGE_WIDTHS = [1920] as const;
/** Hub hero frames — cap decode width so images are not upscaled in the layout. */
export const HUB_IMAGE_WIDTHS = [1920] as const;
/** Matches --media-frame-width (22rem) in media-frames.css */
export const HUB_IMAGE_SIZES = '(min-width: 1024px) 22rem, min(92vw, 22rem)';
export const CONTENT_FRAME_SIZES = HUB_IMAGE_SIZES;
export const DEFAULT_IMAGE_WIDTHS = HQ_IMAGE_WIDTHS;

export function stripRasterExt(src: string): string {
  return src.replace(RASTER_EXT, '');
}

export function webpSrc(src: string, width: number): string {
  return `${stripRasterExt(src)}-${width}.webp`;
}

export function responsiveSrcSet(src: string, widths: readonly number[] = DEFAULT_IMAGE_WIDTHS): string {
  return widths.map((width) => `${webpSrc(src, width)} ${width}w`).join(', ');
}

/** Default src is 1920 (native 1080p). Larger widths stay in srcset for 1440p and 4K. */
export function defaultWebpSrc(src: string, widths: readonly number[]): string {
  if (widths.includes(1920)) return webpSrc(src, 1920);
  return webpSrc(src, widths[0] ?? 1920);
}
