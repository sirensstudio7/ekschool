"use client";

import React, { useState } from "react";

interface SafeArticleImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export function SafeArticleImage({
  src,
  alt,
  className = "",
  loading = "lazy",
}: SafeArticleImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#CF2B09] via-[#A52207] to-[#580D14] text-white/90 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm tracking-wider uppercase opacity-80">
          ekschool.id
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
