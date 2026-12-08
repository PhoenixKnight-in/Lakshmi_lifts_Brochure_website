import { photo } from '../../lib/photos.js';

/**
 * Responsive picture for a photo slot. `sizes` must describe the rendered width.
 * `priority` marks the LCP image (eager + high fetch priority); everything else lazy-loads.
 */
export default function Photo({
  slot,
  sizes = '100vw',
  priority = false,
  className = '',
  alt,
  style,
  ...rest
}) {
  const p = photo(slot);
  const { avif, webp, jpeg, jpg } = p.sources;
  return (
    <picture className={className} data-slot={slot}>
      {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
      {webp && <source type="image/webp" srcSet={webp} sizes={sizes} />}
      <img
        src={p.img.src}
        srcSet={jpeg || jpg}
        sizes={sizes}
        width={p.img.w}
        height={p.img.h}
        alt={alt ?? p.alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        style={{ objectPosition: p.focus, ...style }}
        {...rest}
      />
    </picture>
  );
}
