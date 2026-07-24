"use client";

import Image from "next/image";
import { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  fallbackText?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  fill,
  className,
  priority,
  fallbackText,
}: ImageWithFallbackProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className={`flex items-center justify-center bg-muted ${className || ""}`}>
        <span className="text-3xl font-bold text-muted-foreground">
          {fallbackText || alt.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      priority={priority}
      onError={() => setImgError(true)}
    />
  );
}