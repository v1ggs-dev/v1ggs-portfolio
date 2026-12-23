import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * Renders an image with a clean architectural fallback frame if the asset fails to load
 * (e.g., offline or unreachable external CDN host).
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fallbackLabel = 'Preview unavailable',
  compact = false,
  loading = 'lazy',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasFailed = !src || failedSrc === src;

  if (hasFailed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-[var(--bg-elevated)] text-[var(--text-muted)] text-center select-none',
          compact ? 'p-2' : 'p-6',
          fallbackClassName || className
        )}
      >
        <ImageOff size={compact ? 16 : 22} aria-hidden="true" />
        {!compact && (
          <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
