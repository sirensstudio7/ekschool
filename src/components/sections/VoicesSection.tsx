"use client";

import React from "react";
import { ArrowUpRight, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { NewsArticle } from "@/types/news";
import { ScriptWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { ScallopWaveDivider } from "@/components/ui/ScallopedShapes";
import { StickerButton } from "@/components/ui/StickerButton";

interface VoicesSectionProps {
  popular: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

const COASTER_PALETTE = [
  { bg: "#F95534", rotate: -5.5, tag: "KAMPUS & MENTAL HEALTH" },
  { bg: "#CF2B09", rotate: 4, tag: "INOVASI BANDUNG" },
  { bg: "#A52207", rotate: -3.5, tag: "KOMUNITAS BUKU" },
  { bg: "#7C1A06", rotate: 5, tag: "FILM & NOSTALGIA SMA" },
];

export function VoicesSection({ popular, onSelectArticle }: VoicesSectionProps) {
  const coasters = popular.slice(0, 4);

  return (
    <section className="relative">
      {/* Top Scalloped Cracker-Wave Divider from Dot-Grid into Dark Editorial Backdrop */}
      <ScallopWaveDivider fill="#161616" bg="#FFFFFF" />

      <div className="relative overflow-hidden bg-[#161616] py-16 sm:py-24 text-white">
        {/* Moody Editorial Photography Backdrop */}
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <SafeArticleImage
            src={
              coasters[2]?.image ??
              "https://ekschool.id/wp-content/uploads/2023/02/people-g5b177891f_1920.jpg"
            }
            alt="Ekschool community editorial backdrop"
            className="h-full w-full object-cover scale-105 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#161616] via-[#161616]/75 to-[#161616]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
          {/* Headline echoing Krackerz "YOU'RE not ALONE" + Die-Cut Acid-Lime Lightning Sticker */}
          <div className="flex flex-col items-center text-center">
            <div className="relative inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <h2 className="font-display-tight uppercase text-[#FFFFFF] text-[32px] sm:text-[58px] md:text-[70px]">
                DISCOVER <ScriptWord className="text-[#C8FF2E]">your</ScriptWord> SPACE
              </h2>
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-[12px] sm:rounded-[14px] bg-[#C8FF2E] text-[#161616] sticker-frame rotate-12"
              >
                <Zap size={22} className="fill-[#161616] text-[#161616] sm:w-[26px] sm:h-[26px]" />
              </span>
            </div>
            <p className="mt-4 max-w-[560px] font-body text-[15px] sm:text-[17px] text-white/75">
              Cerita pilihan dari komunitas buku, startup anak muda Bandung, hingga nostalgia masa
              SMA yang jadi favorit pembaca Ekschool.
            </p>
          </div>

          {/* 4 Overlapping Tilted Coaster Story Cards stepping down Krackerz's Red Ramp */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {coasters.map((article, idx) => {
              const style = COASTER_PALETTE[idx % COASTER_PALETTE.length];
              return (
                <motion.button
                  key={article.id}
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  initial={{ opacity: 0, y: 28, rotate: style.rotate }}
                  whileInView={{ opacity: 1, y: 0, rotate: style.rotate }}
                  whileHover={{ rotate: 0, y: -12, scale: 1.03, zIndex: 30 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  style={{ backgroundColor: style.bg }}
                  className="group relative flex min-h-[296px] flex-col justify-between rounded-[26px] border-[2px] border-[#FFFFFF]/85 p-6 text-left text-white shadow-[0_18px_36px_rgba(0,0,0,0.45)] cursor-pointer"
                >
                  {/* Decorative Stamp Notches / Header */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[36px] leading-none text-[#C8FF2E]">
                        “
                      </span>
                      <span className="rounded-full bg-[#161616]/85 px-2.5 py-1 font-display text-[9.5px] uppercase tracking-wider text-[#C8FF2E]">
                        {style.tag}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-[19px] leading-[1.2] text-white group-hover:text-[#C8FF2E] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 font-body text-[13.5px] leading-relaxed text-white/88">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/25 pt-3.5">
                    <div>
                      <p className="font-display text-[11px] uppercase tracking-wider text-white">
                        {article.primaryCategory}
                      </p>
                      <p className="text-[11px] text-white/75">Ekschool Feature</p>
                    </div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C8FF2E] text-[#161616] border border-[#161616]">
                      <ArrowUpRight size={15} strokeWidth={2.5} />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <StickerButton
              label="Explore Photo Story & Feature"
              href="https://ekschool.id/photo-story/"
              external
              size="md"
              variant="lime"
            />
          </div>
        </div>
      </div>

      {/* Bottom Scallop transition into Warm Cream */}
      <ScallopWaveDivider fill="#161616" bg="#F7F6F0" flip />
    </section>
  );
}
