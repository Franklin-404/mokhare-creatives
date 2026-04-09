import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImageTileProps {
  src: string;
  alt: string;
  aspect?: 'square' | 'video' | '4/3' | '3/2' | 'auto';
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  overlay?: boolean;
  hoverZoom?: boolean;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  width?: number;
  height?: number;
}

const ImageTile: React.FC<ImageTileProps> = ({
  src,
  alt,
  aspect = '4/3',
  rounded = 'xl',
  overlay = true,
  hoverZoom = true,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  width,
  height,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    '4/3': 'aspect-[4/3]',
    '3/2': 'aspect-[3/2]',
    auto: ''
  };

  const roundedClasses = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl'
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-muted',
        aspectClasses[aspect],
        roundedClasses[rounded],
        'shadow-[var(--shadow-card)] transition-all duration-300',
        hoverZoom && 'hover:shadow-[var(--shadow-elegant)]',
        className
      )}
    >
      {/* Loading skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-muted via-muted-dark to-muted bg-[length:200%_100%] animate-pulse" />
      )}
      
      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-border flex items-center justify-center">
              <span className="text-lg">📷</span>
            </div>
            <p className="text-sm">Image unavailable</p>
          </div>
        </div>
      )}

      {/* Main image */}
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={cn(
          'w-full h-full object-cover transition-transform duration-500',
          hoverZoom && 'group-hover:scale-110 hover:scale-110',
          !isLoaded && 'opacity-0',
          isLoaded && 'opacity-100',
          imgClassName
        )}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />

      {/* Gradient overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
    </div>
  );
};

export default ImageTile;