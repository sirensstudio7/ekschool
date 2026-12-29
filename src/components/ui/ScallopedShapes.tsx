import React from "react";

interface ScallopedBadgeProps {
  size?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Generates a crisp 12-lobe scalloped starburst seal path (like Krackerz's
 * lime/vermilion sticker circles and FAQ toggle badges).
 */
function buildScallopPath(lobes = 12, outerR = 46, innerR = 39): string {
  const cx = 50;
  const cy = 50;
  const step = (Math.PI * 2) / lobes;
  const points: string[] = [];

  for (let i = 0; i < lobes; i++) {
    const a1 = i * step;
    const aMid = a1 + step * 0.5;
    const a2 = (i + 1) * step;

    const x1 = cx + innerR * Math.cos(a1);
    const y1 = cy + innerR * Math.sin(a1);
    const xCtrl = cx + outerR * 1.1 * Math.cos(aMid);
    const yCtrl = cy + outerR * 1.1 * Math.sin(aMid);
    const x2 = cx + innerR * Math.cos(a2);
    const y2 = cy + innerR * Math.sin(a2);

    if (i === 0) {
      points.push(`M ${x1.toFixed(2)} ${y1.toFixed(2)}`);
    }
    points.push(`Q ${xCtrl.toFixed(2)} ${yCtrl.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`);
  }

  return `${points.join(" ")} Z`;
}

const SCALLOP_12_PATH = buildScallopPath(12, 46, 39);

export function ScallopedBadge({
  size = 44,
  fill = "#C8FF2E",
  stroke = "#161616",
  strokeWidth = 3,
  className = "",
  children,
}: ScallopedBadgeProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="absolute inset-0 h-full w-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.14)]"
        aria-hidden="true"
      >
        <path
          d={SCALLOP_12_PATH}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center">{children}</span>
    </span>
  );
}

interface WavyEyebrowProps {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  variant?: "vermilion" | "dark" | "lime";
}

export function WavyEyebrow({
  children,
  className = "",
  rotate = -2,
  variant = "vermilion",
}: WavyEyebrowProps) {
  const styles = {
    vermilion: "bg-[#F8330B] text-[#FFFFFF]",
    dark: "bg-[#161616] text-[#C8FF2E]",
    lime: "bg-[#C8FF2E] text-[#161616]",
  }[variant];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-display text-[12px] tracking-[0.06em] uppercase sticker-frame-sm ${styles} ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/**
 * Custom Ekschool brand wordmark honoring ekschool.id's official logo:
 * bold lowercase "ekschool" + circular red "ID" badge + "Discover Your Space".
 */
export function EkschoolWordmark({
  theme = "dark",
  showTagline = true,
  className = "",
}: {
  theme?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}) {
  const wordColor = theme === "dark" ? "text-[#161616]" : "text-[#FFFFFF]";
  const taglineColor = theme === "dark" ? "text-[#CF2B09]" : "text-[#C8FF2E]";

  return (
    <span className={`group inline-flex flex-col leading-none select-none ${className}`}>
      <span className="inline-flex items-center gap-1">
        <span
          className={`font-display text-[23px] sm:text-[26px] tracking-[-0.04em] lowercase ${wordColor}`}
        >
          ekschool
        </span>
        <span className="inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#F8330B] border-[1.5px] border-[#161616] text-[10px] sm:text-[11px] font-display text-white shadow-[0_2px_0_#161616] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
          ID
        </span>
      </span>
      {showTagline && (
        <span
          className={`mt-0.5 whitespace-nowrap text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase ${taglineColor}`}
        >
          Discover Your Space
        </span>
      )}
    </span>
  );
}

/**
 * Playful inline mascot sticker inspired by Krackerz's red 'C'-cracker character,
 * reimagined as an energetic "EK" student newspaper/notebook badge with eyes.
 */
export function EkschoolMascotSticker({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center align-middle select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width="68"
        height="68"
        viewBox="0 0 88 88"
        fill="none"
        className="w-[46px] h-[46px] sm:w-[62px] sm:h-[62px] md:w-[74px] md:h-[74px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.16)]"
      >
        {/* White die-cut halo */}
        <path
          d={buildScallopPath(10, 40, 35)}
          transform="translate(44 44) scale(0.92) translate(-50 -50)"
          fill="#FFFFFF"
        />
        {/* Vermilion scalloped body */}
        <path
          d={buildScallopPath(10, 36, 31)}
          transform="translate(44 44) scale(0.92) translate(-50 -50)"
          fill="#F8330B"
          stroke="#161616"
          strokeWidth="3.2"
        />
        {/* Expressive cartoon eyes */}
        <ellipse cx="35" cy="39" rx="5.5" ry="7" fill="#FFFFFF" stroke="#161616" strokeWidth="2.4" />
        <ellipse cx="52" cy="39" rx="5.5" ry="7" fill="#FFFFFF" stroke="#161616" strokeWidth="2.4" />
        <circle cx="36.5" cy="40" r="2.7" fill="#161616" />
        <circle cx="53.5" cy="40" r="2.7" fill="#161616" />
        {/* Cheerful grin */}
        <path
          d="M34 52C37.5 57.5 49.5 57.5 53 52"
          stroke="#161616"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Acid-lime graduation sparkle star */}
        <path
          d="M68 15L70.5 21.5L77 24L70.5 26.5L68 33L65.5 26.5L59 24L65.5 21.5L68 15Z"
          fill="#C8FF2E"
          stroke="#161616"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Organic white-to-cream cloud-scallop divider under the Hero header.
 */
export function HeroCloudDivider({
  topColor = "#FFFFFF",
  bottomColor = "#F7F6F0",
}: {
  topColor?: string;
  bottomColor?: string;
}) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none pointer-events-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[54px] md:h-[68px]"
      >
        <path
          d="M0,48 C65,12 130,12 195,42 C255,68 310,10 385,36 C455,60 520,8 595,38 C665,64 735,6 810,36 C880,62 945,10 1020,38 C1090,64 1155,10 1230,36 C1305,62 1375,14 1440,42 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/**
 * Crisp repeating scalloped cracker-edge wave divider transitioning into dark sections.
 */
export function ScallopWaveDivider({
  fill = "#161616",
  bg = "transparent",
  flip = false,
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
}) {
  const scallops: string[] = [];
  const count = 24;
  const width = 1440 / count;
  for (let i = 0; i < count; i++) {
    const x1 = i * width;
    const xMid = x1 + width / 2;
    const x2 = x1 + width;
    if (i === 0) scallops.push(`M ${x1} 44`);
    scallops.push(`Q ${xMid} -4 ${x2} 44`);
  }
  scallops.push("L 1440 60 L 0 60 Z");

  return (
    <div
      className={`relative w-full overflow-hidden leading-none pointer-events-none ${
        flip ? "rotate-180" : ""
      }`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="block w-full h-[26px] sm:h-[38px] md:h-[46px]"
      >
        <path d={scallops.join(" ")} fill={fill} />
      </svg>
    </div>
  );
}

/**
 * Giant organic cloud-wave arch rising in deep burgundy (#580D14) out of cream (#F7F6F0),
 * directly echoing Krackerz's dramatic final CTA arch.
 */
export function BurgundyCloudArch() {
  return (
    <div
      className="relative w-full overflow-hidden leading-none pointer-events-none bg-[#F7F6F0]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        className="block w-full h-[76px] sm:h-[110px] md:h-[144px]"
      >
        <path
          d="M0,148 C90,110 155,75 245,96 C320,112 375,38 485,54 C565,66 635,14 720,14 C805,14 875,66 955,54 C1065,38 1120,112 1195,96 C1285,75 1350,110 1440,148 L1440,150 L0,150 Z"
          fill="#580D14"
        />
      </svg>
    </div>
  );
}
