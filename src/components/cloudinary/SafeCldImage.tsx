'use client';

import React from 'react';
import Image from 'next/image';

interface SafeCldImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  layout?: string;
  objectFit?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export function SafeCldImage({
  src,
  alt,
  width,
  height,
  fill,
  layout,
  objectFit,
  className = '',
  sizes,
  priority,
}: SafeCldImageProps) {
  const resolvedSrc = src || '/images/placeholder-property.png';
  const useFill = fill || layout === 'fill' || (!width && !height);
  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  if (useFill) {
    return (
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes={sizes || '100vw'}
        priority={priority}
        className={`${fitClass} ${className}`.trim()}
      />
    );
  }

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      width={width || 400}
      height={height || 300}
      priority={priority}
      className={className}
    />
  );
}

export default SafeCldImage;
