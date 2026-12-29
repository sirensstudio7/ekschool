"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { EkschoolWordmark } from "@/components/ui/ScallopedShapes";
import { SlotRollText } from "@/components/ui/SlotRollText";
import { StickerButton } from "@/components/ui/StickerButton";

const NAV_LINKS = [
  { label: "Headline", href: "#headline" },
  { label: "Rubrik", href: "#rubrik" },
  { label: "Berita", href: "#berita" },
  { label: "Terpopuler", href: "#terpopuler" },
  { label: "Tentang", href: "#tentang" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="pointer-events-none fixed top-0 inset-x-0 z-50 pt-4 sm:pt-5">
      <div className="mx-auto flex max-w-[1260px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Floating Left Brand Wordmark (no heavy backdrop bar, matching krackerz.com) */}
        <a
          href="#top"
          className="pointer-events-auto inline-flex items-center rounded-[12px] px-1.5 py-1 focus:outline-none"
        >
          <EkschoolWordmark theme="dark" />
        </a>

        {/* Krackerz 1-to-1 Right Nav: crisp 1px-bordered white link capsule fused flush
            to the full-height double-framed acid-lime CTA button */}
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto hidden lg:flex items-center"
        >
          <div className="flex h-[52px] items-center rounded-l-[12px] rounded-r-[10px] border border-[#161616] bg-[#FFFFFF] pl-7 pr-8 shadow-[0_3px_12px_rgba(0,0,0,0.06)]">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center text-[15.5px] font-medium text-[#161616] hover:text-[#CF2B09] transition-colors"
                  >
                    <SlotRollText>{item.label}</SlotRollText>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="-ml-3 relative z-10">
            <StickerButton
              label="Buka Ekschool"
              href="https://ekschool.id/"
              external
              size="nav"
              variant="lime"
            />
          </div>
        </nav>

        {/* Mobile Floating Controls */}
        <div className="pointer-events-auto flex items-center gap-2.5 lg:hidden">
          <div className="hidden sm:block">
            <StickerButton
              label="Buka Ekschool"
              href="https://ekschool.id/"
              external
              size="sm"
              variant="lime"
            />
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border-[1.5px] border-[#161616] bg-[#FFFFFF] text-[#161616] sticker-frame-sm active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto mx-auto mt-3 max-w-[1260px] px-4 sm:px-6 lg:hidden"
          >
            <div className="rounded-[18px] border-[1.5px] border-[#161616] bg-[#FFFFFF] p-4 kracker-shadow-lg">
              <ul className="flex flex-col divide-y divide-[#161616]/10">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-3 text-[16px] font-semibold text-[#161616] hover:text-[#CF2B09]"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-display text-[#F8330B]">→</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-2">
                <StickerButton
                  label="Kunjungi Ekschool.id"
                  href="https://ekschool.id/"
                  external
                  size="md"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
