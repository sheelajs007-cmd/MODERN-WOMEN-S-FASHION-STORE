import { useEffect, useState } from 'react';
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
  darkFallback?: boolean;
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
  darkFallback = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  // Reset error state whenever the source path changes (e.g., switching gallery slots)
  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center select-none border ${
          darkFallback
            ? 'border-white/10 text-[#F8F5F0]'
            : 'border-[#E4DDD2] text-[#171717]'
        } ${className}`}
        style={{ backgroundColor: darkFallback ? '#171C23' : backdrop }}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-5 h-5 text-[#B08D57] mb-2 shrink-0" strokeWidth={1.3} />
        <span className="font-serif-display text-base tracking-wide">ÉLORA</span>
        <span
          className={`mt-1 text-[11px] line-clamp-2 max-w-[180px] ${
            darkFallback ? 'text-[#CBD2DA]/80' : 'text-[#665F57]'
          }`}
        >
          {alt}
        </span>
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
