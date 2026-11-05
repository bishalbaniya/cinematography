import { useState } from 'react';
import { FALLBACK_IMAGE } from '../lib/utils';

/**
 * Project image with a stable fallback.
 * The key remounts the element when the URL changes, so the browser never
 * keeps showing the previous image while the new one downloads.
 */
export default function ProjectImage({ src, alt, className = '', useFallback = true, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = failedSrc === src;
  const resolvedSrc = failed
    ? (useFallback ? FALLBACK_IMAGE : null)
    : (src || (useFallback ? FALLBACK_IMAGE : null));

  if (!resolvedSrc) return null;

  return (
    <img
      key={resolvedSrc}
      src={resolvedSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (!failed) setFailedSrc(src);
      }}
      {...props}
    />
  );
}
