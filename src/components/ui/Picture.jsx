/**
 * Responsive <picture> for one image already processed by vite-imagetools (`?as=picture`).
 * `pic` is { sources, img, alt, focus }. Use <Photo slot> everywhere except where a single image
 * must stay out of the photo table (the header's menu photo, which ships in the first download).
 * `sizes` must describe the rendered width; `priority` marks the LCP image.
 */
export default function Picture({
  pic,
  slot,
  sizes = '100vw',
  priority = false,
  className = '',
  alt,
  style,
  ...rest
}) {
  const { avif, webp, jpeg, jpg } = pic.sources;
  return (
    <picture className={className} data-slot={slot}>
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {webp && <source type="image/webp" srcSet={webp} sizes={sizes} />}
      <img
        src={pic.img.src}
        srcSet={jpeg || jpg}
        sizes={sizes}
        width={pic.img.w}
        height={pic.img.h}
        alt={alt ?? pic.alt ?? ''}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        style={{ objectPosition: pic.focus ?? '50% 50%', ...style }}
        {...rest}
      />
    </picture>
  );
}
