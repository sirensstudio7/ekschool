"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Clock, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { formatIndonesianDate } from "@/lib/ekschool";
import type { NewsArticle } from "@/types/news";
import { ScriptWord, StickerWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { ScallopedBadge } from "@/components/ui/ScallopedShapes";
import { StickerButton } from "@/components/ui/StickerButton";

interface FeaturedSectionProps {
  leadArticle: NewsArticle;
  duelArticles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export function FeaturedSection({
  leadArticle,
  duelArticles,
  onSelectArticle,
}: FeaturedSectionProps) {
  const duelRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: duelRef,
    offset: ["start end", "center center"],
  });

  // Scroll-linked card settling matching Krackerz's #sales bitten-corner cards
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-5.5, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [5.5, 0]);
  const cardY = useTransform(scrollYProgress, [0, 1], [44, 0]);

  const firstDuel = duelArticles[0] ?? leadArticle;
  const secondDuel = duelArticles[1] ?? leadArticle;

  return (
    <section id="headline" className="relative scroll-mt-20 bg-[#F7F6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Section Title echoing Krackerz "DESIGN SCHOOL TAUGHT CRAFT. [NOT CASH]" */}
        <div className="text-center">
          <h2 className="font-display-tight uppercase text-[#161616] text-[36px] sm:text-[56px] md:text-[68px]">
            <span className="block">SOROTAN REDAKSI</span>
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <span>EKSCHOOL</span>
              <StickerWord rotate={-2.5} variant="dark-lime" className="text-[0.72em]">
                HARI INI
              </StickerWord>
            </span>
          </h2>
        </div>

        {/* Full-Width Rounded Editorial Poster Showcase */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          onClick={() => onSelectArticle(leadArticle)}
          className="group relative mt-10 sm:mt-14 overflow-hidden rounded-[24px] border-[2px] border-[#161616] bg-[#161616] kracker-shadow-lg cursor-pointer"
        >
          <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] w-full">
            <SafeArticleImage
              src={leadArticle.image}
              alt={leadArticle.title}
              loading="eager"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-[#161616]/55 to-[#161616]/15" />

            {/* Floating Scalloped Acid-Lime Badge */}
            <div className="absolute right-5 top-5 sm:right-8 sm:top-8 z-20 rotate-6 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
              <ScallopedBadge size={88} fill="#C8FF2E" stroke="#161616" strokeWidth={2.8}>
                <div className="flex flex-col items-center text-center leading-tight">
                  <Star size={14} className="fill-[#F8330B] text-[#161616] mb-0.5" />
                  <span className="font-display text-[9.5px] uppercase tracking-wide text-[#161616]">
                    PILIHAN
                  </span>
                  <span className="font-display text-[9.5px] uppercase tracking-wide text-[#CF2B09]">
                    REDAKSI
                  </span>
                </div>
              </ScallopedBadge>
            </div>

            {/* Top Left Metadata */}
            <div className="absolute left-5 top-5 sm:left-8 sm:top-8 z-20 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#F8330B] px-3.5 py-1 font-display text-[11px] uppercase tracking-[0.06em] text-white sticker-frame-sm">
                {leadArticle.primaryCategory}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#161616]/80 border border-white/20 px-3 py-1 text-[12px] font-medium text-[#F7F6F0] backdrop-blur-sm">
                <Clock size={12} className="text-[#C8FF2E]" />
                {leadArticle.readMinutes} mnt baca • {formatIndonesianDate(leadArticle.publishedAt)}
              </span>
            </div>

            {/* Bottom Editorial Poster Content */}
            <div className="relative z-10 flex min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex-col justify-end p-6 sm:p-10 lg:p-12">
              <div className="max-w-[780px]">
                <p className="font-script-accent text-[28px] sm:text-[34px] text-[#C8FF2E] leading-none mb-2">
                  headline utama ekschool
                </p>
                <h3 className="font-display text-[26px] sm:text-[40px] lg:text-[46px] leading-[1.06] text-[#FFFFFF] group-hover:text-[#C8FF2E] transition-colors">
                  {leadArticle.title}
                </h3>
                <p className="mt-3.5 max-w-[640px] font-body text-[15px] sm:text-[17px] leading-relaxed text-[#F7F6F0]/88 line-clamp-2 sm:line-clamp-3">
                  {leadArticle.excerpt}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-[10px] bg-[#C8FF2E] px-4 py-2 font-display text-[13px] uppercase tracking-wider text-[#161616] sticker-frame-sm transition-transform group-hover:translate-x-1">
                  <span>Baca Ringkasan &amp; Sumber</span>
                  <ArrowUpRight size={16} strokeWidth={2.75} />
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* 2-Column Bitten-Corner Duel Cards over Recessed Slots (Krackerz Signature Motif) */}
        <div
          ref={duelRef}
          className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {[
            {
              article: firstDuel,
              bg: "#CF2B09",
              accentLabel: "SCHOOL LIFE",
              scriptWord: "pelajar",
              rotate: leftRotate,
            },
            {
              article: secondDuel,
              bg: "#A52207",
              accentLabel: "HIGH SCHOOL BANDUNG",
              scriptWord: "pilihan",
              rotate: rightRotate,
            },
          ].map((item, idx) => (
            <div
              key={item.article.id}
              className="relative rounded-[24px] bg-[#EDEBE1] p-2 sm:p-2.5 border border-[#161616]/10"
            >
              {/* Recessed Slot Corner Indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 z-0 font-display text-[11px] uppercase tracking-widest text-[#161616]/30"
              >
                0{idx + 2}
              </span>

              <motion.article
                style={{ rotate: item.rotate, y: cardY, backgroundColor: item.bg }}
                onClick={() => onSelectArticle(item.article)}
                className="group bitten-tr relative z-10 flex h-full flex-col justify-between rounded-[20px] p-6 sm:p-8 text-[#FFFFFF] kracker-shadow-lg transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#161616] px-3 py-1 font-display text-[11px] uppercase tracking-[0.06em] text-[#C8FF2E]">
                    {item.accentLabel}
                  </span>

                  <h3 className="mt-4 font-display text-[22px] sm:text-[28px] leading-[1.12] uppercase">
                    {item.article.title}
                  </h3>

                  <p className="mt-3 font-body text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#FFFFFF]/88 line-clamp-3">
                    {item.article.excerpt}
                  </p>
                </div>

                {/* White-framed Editorial Thumbnail */}
                <div className="mt-6 flex items-end justify-between gap-4">
                  <div className="relative h-[108px] w-[156px] sm:h-[120px] sm:w-[180px] shrink-0 overflow-hidden rounded-[12px] border-[4px] border-[#FFFFFF] shadow-md">
                    <SafeArticleImage
                      src={item.article.image}
                      alt={item.article.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col items-end text-right">
                    <ScriptWord className="text-[#C8FF2E] text-[24px] sm:text-[28px]">
                      {item.scriptWord}
                    </ScriptWord>
                    <span className="mt-1 text-[12px] text-white/80">
                      {formatIndonesianDate(item.article.publishedAt)}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FFFFFF] px-3 py-1 text-[12px] font-bold text-[#161616] transition-colors group-hover:bg-[#C8FF2E]">
                      Baca <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <StickerButton label="Lihat Semua Berita Terbaru" href="#berita" size="md" variant="lime" />
        </div>
      </div>
    </section>
  );
}
