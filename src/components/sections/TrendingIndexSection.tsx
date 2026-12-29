"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Flame, Megaphone } from "lucide-react";
import { motion, useInView } from "motion/react";
import { EDITORIAL_STATS } from "@/data/fallback-news";
import { formatIndonesianDate } from "@/lib/ekschool";
import type { NewsArticle } from "@/types/news";
import { StickerWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { ScallopedBadge } from "@/components/ui/ScallopedShapes";

interface TrendingIndexSectionProps {
  popular: NewsArticle[];
  latestFallback: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 950;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function TrendingIndexSection({
  popular,
  latestFallback,
  onSelectArticle,
}: TrendingIndexSectionProps) {
  const heroPopular = popular[0] ?? latestFallback[0];
  const indexRows = [...popular, ...latestFallback.slice(0, 2)].slice(0, 5);

  return (
    <section id="terpopuler" className="relative scroll-mt-20 bg-dot-grid py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Header echoing Krackerz "MEET [PENNY] / the mind behind krackerz" */}
        <div className="text-center">
          <h2 className="font-display-tight uppercase text-[#161616] text-[36px] sm:text-[56px] md:text-[68px] inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>LAGI</span>
            <StickerWord rotate={-2.5} variant="dark-lime" className="text-[0.76em]">
              RAMAI
            </StickerWord>
          </h2>
          <p className="mt-2 font-script-accent text-[30px] sm:text-[38px] text-[#F8330B] leading-tight">
            paling banyak dibaca di ekschool
          </p>
        </div>

        {/* 2-Column Editorial Composition (Krackerz #meet-penny layout) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Scalloped Stamp-Edge Featured Story Photo + Speech Bubble + Megaphone Seal */}
          {heroPopular && (
            <div className="lg:col-span-5">
              <div
                onClick={() => onSelectArticle(heroPopular)}
                className="group relative mx-auto max-w-[440px] cursor-pointer"
              >
                {/* Crisp White Speech Bubble Pill (sharp bottom-left corner) */}
                <div className="relative z-20 -mb-5 ml-auto mr-2 w-fit max-w-[260px] rounded-t-[20px] rounded-br-[20px] rounded-bl-none border-[1.5px] border-[#161616] bg-[#FFFFFF] px-4 py-2.5 text-[13px] font-semibold text-[#161616] kracker-shadow">
                  <span className="inline-flex items-center gap-1.5">
                    <Flame size={14} className="fill-[#F8330B] text-[#161616]" />
                    #1 Paling Banyak Dibaca!
                  </span>
                </div>

                {/* Postage-Stamp Scalloped Frame */}
                <div className="relative rounded-[26px] border-[3px] border-dashed border-[#161616]/45 bg-[#FFFFFF] p-3 kracker-shadow-lg transition-transform duration-300 group-hover:-rotate-1">
                  <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] border-[2px] border-[#161616] bg-[#161616]">
                    <SafeArticleImage
                      src={heroPopular.image}
                      alt={heroPopular.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="inline-block rounded-full bg-[#F8330B] px-3 py-1 font-display text-[10px] uppercase tracking-wider text-white">
                        {heroPopular.primaryCategory}
                      </span>
                      <h3 className="mt-2.5 font-display text-[22px] sm:text-[25px] leading-[1.15] group-hover:text-[#C8FF2E] transition-colors">
                        {heroPopular.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] text-white/80 line-clamp-2">
                        {heroPopular.excerpt}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom-Right Scalloped Acid-Lime Megaphone Seal */}
                <div className="absolute -bottom-5 -right-2 sm:-right-4 z-20 rotate-12 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105">
                  <ScallopedBadge size={76} fill="#C8FF2E" stroke="#161616" strokeWidth={2.8}>
                    <Megaphone size={26} strokeWidth={2.3} className="text-[#161616]" />
                  </ScallopedBadge>
                </div>
              </div>
            </div>
          )}

          {/* Right Column: 4 Bitten-Corner Stat Tiles + Swiss Hairline Ranking Index */}
          <div className="lg:col-span-7 flex flex-col gap-9">
            {/* 4 Progressive Crimson Bitten-Corner Stat Tiles */}
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
              {EDITORIAL_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="bitten-br relative flex min-h-[144px] flex-col justify-between rounded-[18px] p-4 sm:p-5 text-white kracker-shadow"
                  style={{ backgroundColor: stat.bg }}
                >
                  <div className="font-display text-[36px] sm:text-[42px] leading-none tracking-[-0.04em] text-[#FFFFFF]">
                    <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-4 pr-3">
                    <p className="font-display text-[11px] uppercase tracking-[0.06em] text-[#C8FF2E]">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-white/80">
                      {stat.sublabel}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Swiss-Editorial Hairline Index Table (1px solid #161616 dividers) */}
            <div className="rounded-[20px] border-[1.5px] border-[#161616] bg-[#FFFFFF] p-5 sm:p-7 kracker-shadow">
              <div className="flex items-center justify-between pb-3 border-b border-[#161616]">
                <span className="font-display text-[13px] uppercase tracking-[0.07em] text-[#161616]">
                  TOP 5 BACAAN POPULER EKSCHOOL
                </span>
                <span className="text-[12px] font-medium text-[#646464]">
                  Klik untuk pratinjau
                </span>
              </div>

              <div className="divide-y divide-[#161616]/80">
                {indexRows.map((row, idx) => (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => onSelectArticle(row)}
                    className="group flex w-full items-center gap-3 sm:gap-5 py-3.5 sm:py-4 text-left transition-colors hover:bg-[#F7F6F0] px-2 -mx-2 rounded-[8px] cursor-pointer"
                  >
                    <span className="w-8 shrink-0 font-display text-[18px] text-[#CF2B09] group-hover:text-[#161616]">
                      0{idx + 1}
                    </span>
                    <span className="flex-1 text-[14.5px] sm:text-[15.5px] font-semibold leading-snug text-[#161616] group-hover:text-[#CF2B09] transition-colors">
                      {row.title}
                    </span>
                    <span className="hidden sm:inline-block shrink-0 rounded-full border border-[#161616]/20 bg-[#F7F6F0] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#3D3D3D]">
                      {row.primaryCategory}
                    </span>
                    <span className="hidden md:inline-block w-24 shrink-0 text-right text-[12px] text-[#646464]">
                      {formatIndonesianDate(row.publishedAt)}
                    </span>
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#161616] bg-[#FFFFFF] text-[#161616] transition-all group-hover:bg-[#C8FF2E] group-hover:rotate-12">
                      <ArrowUpRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
