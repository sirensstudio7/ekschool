"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { ScallopedBadge } from "@/components/ui/ScallopedShapes";
import { SlotRollText } from "@/components/ui/SlotRollText";

interface StickerButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: "lime" | "cream" | "dark";
  size?: "sm" | "nav" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
}

export function StickerButton({
  label,
  href,
  external = false,
  onClick,
  variant = "lime",
  size = "md",
  className = "",
  showArrow = true,
}: StickerButtonProps) {
  const variantClasses = {
    lime: "bg-[#C8FF2E] hover:bg-[#d3ff56] text-[#161616]",
    cream: "bg-[#F7F6F0] hover:bg-[#FFFFFF] text-[#161616]",
    dark: "bg-[#161616] hover:bg-[#2a2a2a] text-[#C8FF2E]",
  }[variant];

  const sizeClasses = {
    sm: "h-10 px-4 text-[13px] gap-2 rounded-[9px]",
    nav: "h-[50px] px-5 text-[15px] gap-2.5 rounded-[10px]",
    md: "h-[52px] px-6 text-[15.5px] gap-2.5 rounded-[10px]",
    lg: "h-[56px] px-7 text-[16.5px] gap-3 rounded-[11px]",
  }[size];

  const badgeSize = size === "sm" ? 23 : size === "lg" ? 28 : 26;
  const badgeColor = variant === "dark" ? "#C8FF2E" : "#F8330B";
  const arrowColor = variant === "dark" ? "#161616" : "#FFFFFF";

  const content = (
    <>
      <SlotRollText className="font-display tracking-[0.02em] uppercase">
        {label}
      </SlotRollText>
      {showArrow && (
        <span className="inline-flex shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:scale-105">
          <ScallopedBadge
            size={badgeSize}
            fill={badgeColor}
            stroke="#161616"
            strokeWidth={2.5}
          >
            <ArrowRight
              size={size === "sm" ? 12 : 14}
              strokeWidth={2.75}
              color={arrowColor}
            />
          </ScallopedBadge>
        </span>
      )}
    </>
  );

  const sharedClass = `group inline-flex items-center justify-center font-semibold sticker-frame cursor-pointer transition-all duration-200 active:scale-[0.98] ${variantClasses} ${sizeClasses} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={sharedClass}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClass}>
      {content}
    </button>
  );
}
