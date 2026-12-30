import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackLabel,
  className = 'w-full h-full object-cover',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex items-end p-5 bg-gradient-to-br from-[#0B0B10] via-[#1C1630] to-[#3B1E78] text-white/90"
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="eager"
    />
  );
}
