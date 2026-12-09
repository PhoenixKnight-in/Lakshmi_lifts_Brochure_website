import { photo } from '../../lib/photos.js';
import Picture from './Picture.jsx';

/**
 * Responsive picture for a photo slot. `sizes` must describe the rendered width.
 * `priority` marks the LCP image (eager + high fetch priority); everything else lazy-loads.
 */
export default function Photo({ slot, ...rest }) {
  return <Picture pic={photo(slot)} slot={slot} {...rest} />;
}
