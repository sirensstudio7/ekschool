"use client";

import React from "react";
import { ArrowUpRight, Rocket, Sparkles, Zap } from "lucide-react";
import { ScriptWord, StickerWord } from "@/components/ui/MixedHeading";
import {
  BurgundyCloudArch,
  EkschoolWordmark,
  ScallopedBadge,
} from "@/components/ui/ScallopedShapes";
import { SlotRollText } from "@/components/ui/SlotRollText";
import { StickerButton } from "@/components/ui/StickerButton";

const FOOTER_LINKS = [
  { label: "Redaksi", href: "https://ekschool.id/redaksi/" },
  { label: "Contact", href: "https://ekschool.id/contact/" },
  { label: "FAQ", href: "https://ekschool.id/faq/" },
  { label: "Career", href: "https://ekschool.id/career/" },
  { label: "Internship", href: "https://ekschool.id/intership/" },
];

export function FooterSection() {
  return (
    <footer className="relative">
      {/* Giant Organic Cloud-Wave Arch rising in Deep Burgundy (#580D14) */}
      <BurgundyCloudArch />

      {/* Dramatic Final CTA Block */}
      <div className="relative overflow-hidden bg-[#580D14] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-24 text-center text-white">
        <div className="relative mx-auto max-w-[920px]">
          {/* Floating Die-Cut Stickers echoing Krackerz #cta */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute -left-6 top-2 -rotate-12"
          >
            <ScallopedBadge size={68} fill="#C8FF2E" stroke="#161616" strokeWidth={2.8}>
              <Rocket size={26} className="text-[#161616]" />
            </ScallopedBadge>
          </div>
          <div
            aria-hidden="true"
            className="hidden md:block absolute -right-4 top-4 rotate-12"
          >
            <ScallopedBadge size={64} fill="#F8330B" stroke="#161616" strokeWidth={2.8}>
              <Zap size={24} className="fill-[#C8FF2E] text-[#161616]" />
            </ScallopedBadge>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[12px] font-display uppercase tracking-[0.08em] text-[#C8FF2E]">
            <Sparkles size={13} />
            DISCOVER YOUR SPACE
          </div>

          <h2 className="mt-5 font-display-tight uppercase text-white text-[36px] sm:text-[56px] md:text-[68px]">
            <span className="block">
              JANGAN <ScriptWord className="text-[#C8FF2E]">sampai</ScriptWord>
            </span>
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-3">
              <StickerWord rotate={-2} variant="lime-dark" className="text-[0.75em]">
                KETINGGALAN
              </StickerWord>
              <span>BERITA</span>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[540px] font-body text-[15px] sm:text-[17px] text-[#F7F6F0]/80">
            Ikuti update harian dunia sekolah, kampus, beasiswa, dan gaya hidup anak muda langsung
            di portal resmi ekschool.id.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <StickerButton
              label="Kunjungi Ekschool.id"
              href="https://ekschool.id/"
              external
              size="lg"
              variant="lime"
            />
            <StickerButton
              label="Kembali ke Atas"
              href="#top"
              size="lg"
              variant="cream"
              showArrow={false}
            />
          </div>
        </div>
      </div>

      {/* Seamless Deep Burgundy Footer Bar */}
      <div className="bg-[#580D14] border-t border-white/15">
        <div className="mx-auto max-w-[1220px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <EkschoolWordmark theme="light" />
              <p className="mt-3 max-w-[380px] text-[13.5px] leading-relaxed text-[#F7F6F0]/75">
                Portal berita pelajar, informasi sekolah menengah &amp; kampus, beasiswa, serta
                gaya hidup anak muda Indonesia.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <nav aria-label="Tautan footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[14px] font-medium text-[#F7F6F0] hover:text-[#C8FF2E] transition-colors"
                  >
                    <SlotRollText>{link.label}</SlotRollText>
                    <ArrowUpRight size={13} className="opacity-70" />
                  </a>
                ))}
              </nav>

              <a
                href="https://ekschool.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#C8FF2E] px-3.5 py-2 font-display text-[12px] uppercase tracking-wider text-[#161616] sticker-frame-sm transition-transform hover:-rotate-2"
              >
                ekschool.id <ArrowUpRight size={14} strokeWidth={2.75} />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-[12.5px] text-[#F7F6F0]/65 sm:flex-row sm:items-center">
            <p>© 2026 Ekschool. Hak Cipta Dilindungi Undang-Undang.</p>
            <p>Editorial Landing Showcase — Powered by live ekschool.id headlines.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
