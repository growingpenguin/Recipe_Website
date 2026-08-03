import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Eager-load above-the-fold images; everything else stays lazy. */
  priority?: boolean;
  /** Shown inside the fallback tile when the photograph cannot be loaded. */
  fallbackLabel?: string;
  sizes?: string;
}

/**
 * Photography wrapper that handles the three states an image can be in:
 * loading (shimmer placeholder), loaded (fades in), and failed (a warm
 * gradient tile with the dish name, so a dead URL never leaves a broken icon
 * or a collapsed layout).
 */
export function SmartImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackLabel,
  sizes,
}: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  if (status === 'error') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-beige via-beige-deep to-olive/25 ${className}`}
      >
        <span className="px-6 text-center font-display text-lg text-charcoal-soft/70">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <span className={`relative block overflow-hidden bg-beige ${className}`}>
      {status === 'loading' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-beige"
        >
          <span className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-ivory/70 to-transparent" />
        </span>
      )}
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}
