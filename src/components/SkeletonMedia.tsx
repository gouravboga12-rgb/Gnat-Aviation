"use client";

import { useEffect, useRef, useState } from "react";

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  dark?: boolean;
  priority?: boolean;
}

export default function SkeletonImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  wrapperClassName = "",
  dark = false,
  priority = false,
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (
      imgRef.current &&
      imgRef.current.complete &&
      imgRef.current.naturalWidth > 0
    ) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 z-10 pointer-events-none ${
            dark ? "skeleton-shimmer-dark" : "skeleton-shimmer"
          }`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
