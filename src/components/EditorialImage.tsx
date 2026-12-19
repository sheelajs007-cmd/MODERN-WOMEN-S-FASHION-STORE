import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  filter?: string;
  scale?: number;
  backdrop?: string;
  loading?: 'lazy' | 'eager';
}

export default function EditorialImage({
  src,
  alt,
  className = '',
  objectPosition = 'center 18%',
  filter,
  scale,
  backdrop = '#EFE9E0',
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center select-none ${className}`}
        style={{ backgroundColor: backdrop }}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-5 h-5 text-[#B08D57] mb-2" strokeWidth={1.3} />
        <span className="font-serif-display text-lg tracking-wide text-[#171717]">ÉLORA</span>
        <span className="mt-1 text-xs text-[#665F57] line-clamp-2 max-w-[180px]">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{ backgroundColor: backdrop }}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out"
        style={{
          objectPosition,
          filter: filter || undefined,
          transform: scale ? `scale(${scale})` : undefined,
        }}
      />
    </div>
  );
}
