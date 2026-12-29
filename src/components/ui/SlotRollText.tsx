"use client";

import React from "react";

interface SlotRollTextProps {
  children: string;
  className?: string;
}

/**
 * Recreates Krackerz's signature vertical slot-machine hover roll
 * on navigation links and CTA button labels.
 */
export function SlotRollText({ children, className = "" }: SlotRollTextProps) {
  return (
    <span
      className={`relative inline-flex overflow-hidden align-middle leading-[1.15] ${className}`}
    >
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[115%]">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 inline-block translate-y-[115%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}
