"use client";

import React from "react";
import { Flame } from "lucide-react";
import { motion } from "motion/react";
import { formatIndonesianDate } from "@/lib/ekschool";
import type { NewsArticle } from "@/types/news";
import { ScriptWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import {
  EkschoolMascotSticker,
  ScallopedBadge,
} from "@/components/ui/ScallopedShapes";
import { StickerButton } from "@/components/ui/StickerButton";

interface HeroSectionProps {
  articles: NewsArticle[];
  feedSource: "live" | "fallback";
  onSelectArticle: (article: NewsArticle) => void;
}

const CARD_TILTS = [-4, 2.5, -2.5, 3, -3.2, 2.8];
const STICKER_STYLES = [
  { bg: "#C8FF2E", text: "#161616" },
  { bg: "#F8330B", text: "#FFFFFF" },
  { bg: "#161616", text: "#C8FF2E" },
  { bg: "#FFFFFF", text: "#CF2B09" },
  { bg: "#C8FF2E", text: "#161616" },
  { bg: "#580D14", text: "#C8FF2E" },
];

export function HeroSection({
  articles,
  feedSource,
  onSelectArticle,
}: HeroSectionProps) {
  const stripArticles = articles.slice(0, 6);
  const loopedArticles = [...stripArticles, ...stripArticles];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFFFFF] pt-[108px] sm:pt-[126px]"
    >
      {/* Organic Warm-Cream Cloud Framing matching krackerz.com's exact hero silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] sm:h-[64%] w-full"
      >
        <path
          d="M 0,68 C 58,124 128,158 192,126 C 245,100 285,220 385,244 C 460,262 515,215 588,248 C 668,284 745,288 835,252 C 920,218 985,244 1068,188 C 1140,140 1192,202 1278,176 C 1345,155 1396,86 1440,34 L 1440,520 L 0,520 Z"
          fill="#F7F6F0"
        />
      </svg>

      {/* Focused Above-the-Fold Hero Centerpiece */}
      <div className="relative z-10 mx-auto max-w-[1160px] px-4 sm:px-6 text-center">
        {/* Charcoal Eyebrow Pill + Overlapping Scalloped Acid-Lime Seal */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          <div className="relative inline-flex items-center rounded-[10px] bg-[#161616] pl-11 pr-5 py-2 text-[11px] sm:text-[13px] font-display tracking-[0.06em] uppercase text-[#C8FF2E] shadow-[0_4px_14px_rgba(0,0,0,0.14)]">
            <span className="absolute -left-3.5 top-1/2 -translate-y-1/2 -rotate-12">
              <ScallopedBadge size={40} fill="#C8FF2E" stroke="#161616" strokeWidth={2.8}>
                <Flame size={17} className="text-[#161616] fill-[#F8330B]" />
              </ScallopedBadge>
            </span>
            <span>
              PORTAL BERITA PELAJAR &amp; GAYA HIDUP INDONESIA
              {feedSource === "live" ? " • LIVE" : ""}
            </span>
          </div>
        </motion.div>

        {/* Krackerz-Style 3-Line Mixed-Case Display H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-7 font-display-tight uppercase text-[#161616] text-[38px] sm:text-[62px] md:text-[78px] lg:text-[86px] tracking-[-0.03em] leading-[1.03]"
        >
          <span className="block">KABAR SEKOLAH</span>
          <span className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4">
            <EkschoolMascotSticker className="-rotate-6 hover:rotate-6 transition-transform duration-300" />
            <span>YANG</span>
            <ScriptWord className="text-[#161616] -rotate-2 -translate-y-1">nggak</ScriptWord>
            <span>BOLEH</span>
          </span>
          <span className="mt-2 sm:mt-2.5 block">KAMU LEWATIN</span>
        </motion.h1>

        {/* Single Centered Acid-Lime CTA Button (clean like Krackerz so photo cards sit above the fold) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-8 sm:mt-9 flex items-center justify-center"
        >
          <StickerButton
            label="Baca Headline Hari Ini"
            href="#headline"
            size="md"
            variant="lime"
          />
        </motion.div>
      </div>

      {/* Prominent Above-the-Fold Full-Bleed Tilted Photo-Card Strip */}
      <div className="relative z-10 mt-10 sm:mt-12 pb-10 sm:pb-14">
        <div className="marquee-viewport relative w-full overflow-hidden py-6">
          <div className="marquee-track gap-4 sm:gap-5 pl-5">
            {loopedArticles.map((article, index) => {
              const tilt = CARD_TILTS[index % CARD_TILTS.length];
              const badge = STICKER_STYLES[index % STICKER_STYLES.length];

              return (
                <button
                  key={`${article.id}-${index}`}
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  style={{ ["--card-tilt" as string]: `${tilt}deg` }}
                  className="group relative h-[255px] w-[228px] sm:h-[296px] sm:w-[258px] shrink-0 overflow-visible text-left transition-transform duration-300 ease-out [transform:rotate(var(--card-tilt))] hover:[transform:rotate(0deg)_translateY(-10px)_scale(1.03)] hover:z-20 cursor-pointer"
                >
                  {/* Floating Die-Cut Category Sticker */}
                  <span
                    className="pointer-events-none absolute -top-3 right-3 z-20 rounded-full px-3 py-1 font-display text-[10px] uppercase tracking-[0.06em] sticker-frame-sm transition-transform duration-300 group-hover:rotate-3"
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {article.primaryCategory}
                  </span>

                  {/* Full-Bleed Photo Frame with Thin Maroon Border (exact Krackerz hero card look) */}
                  <div className="relative h-full w-full overflow-hidden rounded-[18px] border-[2px] border-[#531104] bg-[#161616] kracker-shadow-lg">
                    <SafeArticleImage
                      src={article.image}
                      alt={article.title}
                      loading={index < 6 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616]/90 via-[#161616]/25 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <span className="inline-block rounded-md bg-[#161616]/80 px-2 py-0.5 text-[10.5px] font-medium text-[#C8FF2E] backdrop-blur-sm">
                        {formatIndonesianDate(article.publishedAt)}
                      </span>
                      <h2 className="mt-1.5 line-clamp-2 text-[14.5px] sm:text-[15.5px] font-bold leading-[1.26] text-[#FFFFFF] group-hover:text-[#C8FF2E] transition-colors">
                        {article.title}
                      </h2>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
