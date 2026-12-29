import React from "react";

interface StickerWordProps {
  children: React.ReactNode;
  rotate?: number;
  variant?: "dark-lime" | "lime-dark" | "vermilion-white";
  className?: string;
}

/**
 * Krackerz's signature tilted chunky sticker word inside display headlines
 * (e.g., "NOT CASH", "KRACK", "LEVEL UP" -> "HARI INI", "FAVORITMU").
 */
export function StickerWord({
  children,
  rotate = -2.5,
  variant = "dark-lime",
  className = "",
}: StickerWordProps) {
  const palette = {
    "dark-lime": "bg-[#161616] text-[#C8FF2E]",
    "lime-dark": "bg-[#C8FF2E] text-[#161616]",
    "vermilion-white": "bg-[#F8330B] text-[#FFFFFF]",
  }[variant];

  return (
    <span
      className={`inline-block rounded-[12px] px-3.5 sm:px-5 py-1 sm:py-1.5 font-display uppercase leading-none sticker-frame align-middle ${palette} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/**
 * Inline brush-script lowercase word contrasting chunky uppercase display type
 * (recreating Highway Motel Sans's signature mixed-case rhythm).
 */
export function ScriptWord({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`font-script-accent inline-block font-normal lowercase tracking-normal leading-[0.88] text-[1.18em] px-1 ${className}`}
    >
      {children}
    </span>
  );
}
