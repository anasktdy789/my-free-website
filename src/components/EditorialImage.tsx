import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
}

export function EditorialImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
  loading = 'eager',
  width = 1200,
  height = 900,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex items-end p-5 bg-gradient-to-br from-[#0B0B10] via-[#261611] to-[#5E301F] text-white/90"
      >
        <span className="font-display text-sm font-medium tracking-tight">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading={loading}
      decoding="async"
    />
  );
}
