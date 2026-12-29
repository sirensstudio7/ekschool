"use client";

import React, { useRef, useState } from "react";
import { Plus, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ_ITEMS, MASTHEAD_MEMBERS } from "@/data/fallback-news";
import { ScriptWord, StickerWord } from "@/components/ui/MixedHeading";
import { ScallopedBadge, WavyEyebrow } from "@/components/ui/ScallopedShapes";

const ZINE_STICKERS = [
  {
    id: "ekschool-id",
    text: "ekschool ID",
    bg: "#F8330B",
    color: "#FFFFFF",
    rotate: -4,
  },
  {
    id: "bandung",
    text: "★ BANDUNG",
    bg: "#C8FF2E",
    color: "#161616",
    rotate: 3,
  },
  {
    id: "tka-ready",
    text: "TKA 2027 READY",
    bg: "#161616",
    color: "#C8FF2E",
    rotate: -2.5,
  },
  {
    id: "pelajar",
    text: "SCHOOL LIFE",
    bg: "#FFFFFF",
    color: "#CF2B09",
    rotate: 3.5,
  },
  {
    id: "beasiswa",
    text: "⚡ BEASISWA",
    bg: "#580D14",
    color: "#C8FF2E",
    rotate: -3,
  },
  {
    id: "discover",
    text: "DISCOVER YOUR SPACE",
    bg: "#CF2B09",
    color: "#FFFFFF",
    rotate: 2,
  },
];

export function CommunityFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [resetSeed, setResetSeed] = useState(0);
  const boardRef = useRef<HTMLDivElement | null>(null);

  return (
    <section id="tentang" className="relative scroll-mt-20 bg-[#F7F6F0] py-16 sm:py-24">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Part A: Interactive Student Zine Sticker Board */}
        <div className="rounded-[28px] border-[2px] border-[#161616] bg-[#580D14] p-6 sm:p-10 text-white kracker-shadow-lg">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <WavyEyebrow variant="lime" rotate={-2}>
                <Sparkles size={12} /> ZINE PLAYGROUND
              </WavyEyebrow>
              <h2 className="mt-4 font-display-tight uppercase text-[30px] sm:text-[42px] text-white">
                TEMPEL STIKER <ScriptWord className="text-[#C8FF2E]">gaya</ScriptWord> SEKOLAHMU
              </h2>
              <p className="mt-3 font-body text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#F7F6F0]/80">
                Terinspirasi semangat zine pelajar &amp; papan mading sekolah — geser dan atur
                stiker <strong className="text-white">Ekschool</strong> sesukamu di papan catatan
                ini!
              </p>
              <button
                type="button"
                onClick={() => setResetSeed((s) => s + 1)}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#C8FF2E] hover:text-[#161616] hover:border-[#161616] cursor-pointer"
              >
                <RotateCcw size={14} />
                Susun Ulang Stiker
              </button>
            </div>

            {/* Draggable Notebook Canvas */}
            <div className="lg:col-span-7">
              <div
                ref={boardRef}
                className="relative min-h-[250px] sm:min-h-[268px] w-full overflow-hidden rounded-[20px] border-[2px] border-[#161616] bg-dot-grid pt-14 pb-7 pl-9 pr-5 shadow-inner flex items-center justify-center"
              >
                {/* Notebook Top Speech Hint */}
                <div className="pointer-events-none absolute right-3.5 top-3 rounded-t-[14px] rounded-bl-[14px] rounded-br-none border border-[#161616] bg-[#F7F6F0] px-3 py-1 text-[11.5px] font-semibold text-[#161616]">
                  Geser stiker di sini ✦
                </div>

                {/* Notebook Spiral Rings Decoration */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-2.5 flex flex-col justify-between"
                >
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-3 w-3 rounded-full border border-[#161616]/40 bg-[#580D14]/25"
                    />
                  ))}
                </div>

                {/* Draggable Die-Cut Stickers in clean non-overlapping initial layout */}
                <div
                  key={resetSeed}
                  className="relative flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-5"
                >
                  {ZINE_STICKERS.map((sticker) => (
                    <motion.div
                      key={sticker.id}
                      drag
                      dragConstraints={boardRef}
                      dragElastic={0.14}
                      whileHover={{ scale: 1.07, zIndex: 30 }}
                      whileDrag={{ scale: 1.12, rotate: 0, zIndex: 40 }}
                      initial={{ rotate: sticker.rotate }}
                      style={{
                        backgroundColor: sticker.bg,
                        color: sticker.color,
                      }}
                      className="relative inline-flex select-none items-center rounded-[12px] px-4 py-2 font-display text-[12px] sm:text-[13.5px] uppercase tracking-[0.04em] sticker-frame-sm cursor-grab active:cursor-grabbing"
                    >
                      {sticker.text}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: FAQ & Redaksi Masthead Split (Krackerz #faq layout) */}
        <div className="mt-20 sm:mt-28 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Wavy FAQ Sticker + Headline + Real Ekschool Redaksi Masthead */}
          <div className="lg:col-span-5">
            <WavyEyebrow variant="vermilion" rotate={-3}>
              FAQ &amp; REDAKSI
            </WavyEyebrow>

            <h2 className="mt-5 font-display-tight uppercase text-[#161616] text-[36px] sm:text-[48px]">
              <span className="block">KENAL LEBIH</span>
              <span className="mt-1 inline-flex flex-wrap items-center gap-3">
                <ScriptWord className="text-[#CF2B09]">dekat</ScriptWord>
                <StickerWord rotate={2} variant="dark-lime" className="text-[0.68em]">
                  EKSCHOOL
                </StickerWord>
              </span>
            </h2>

            <p className="mt-4 font-body text-[15px] leading-relaxed text-[#3D3D3D]">
              Punya pertanyaan soal rubrik, publikasi acara OSIS/kampus, atau peluang magang di
              redaksi? Semua infonya ada di sini.
            </p>

            {/* Compact Real Ekschool Masthead Card */}
            <div className="mt-6 rounded-[18px] border-[1.5px] border-[#161616] bg-[#FFFFFF] p-5 kracker-shadow">
              <div className="flex items-center justify-between border-b border-[#161616]/15 pb-2.5">
                <span className="font-display text-[12px] uppercase tracking-[0.07em] text-[#CF2B09]">
                  TIM REDAKSI EKSCHOOL.ID
                </span>
                <a
                  href="https://ekschool.id/redaksi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] font-semibold text-[#161616] underline decoration-[#C8FF2E] decoration-2 underline-offset-4 hover:text-[#CF2B09]"
                >
                  Lihat Redaksi ↗
                </a>
              </div>
              <dl className="mt-3 space-y-2 text-[13px]">
                {MASTHEAD_MEMBERS.map((member) => (
                  <div key={member.role} className="flex flex-col sm:flex-row sm:justify-between gap-0.5">
                    <dt className="font-semibold text-[#646464]">{member.role}</dt>
                    <dd className="font-medium text-[#161616] sm:text-right">{member.names}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: 5 Stacked White Accordion Cards with Scalloped Acid-Lime '+' Badges */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-[18px] border-[1.5px] border-[#161616]/15 bg-[#FFFFFF] kracker-shadow transition-colors hover:border-[#161616]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                  >
                    <span className="text-[16px] sm:text-[18px] font-bold leading-snug text-[#161616]">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <ScallopedBadge size={38} fill="#C8FF2E" stroke="#161616" strokeWidth={2.8}>
                        <Plus size={18} strokeWidth={2.75} className="text-[#161616]" />
                      </ScallopedBadge>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="border-t border-[#161616]/10 px-5 pb-5 pt-3.5 sm:px-6 font-body text-[15px] leading-[1.68] text-[#3D3D3D]">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
