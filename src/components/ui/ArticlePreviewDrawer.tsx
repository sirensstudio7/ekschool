"use client";

import React, { useEffect, useState } from "react";
import { Calendar, Check, Clock, Link2, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { formatIndonesianDate } from "@/lib/ekschool";
import type { NewsArticle } from "@/types/news";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { StickerButton } from "@/components/ui/StickerButton";

interface ArticlePreviewDrawerProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function ArticlePreviewDrawer({
  article,
  onClose,
}: ArticlePreviewDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!article) return;
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [article, onClose]);

  const handleCopyLink = async () => {
    if (!article) return;
    try {
      await navigator.clipboard.writeText(article.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#161616]/70 backdrop-blur-sm"
          />

          {/* Tactile Krackerz-Styled Quick Read Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="relative z-10 max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-t-[26px] sm:rounded-[26px] border-[2px] border-[#161616] bg-[#F7F6F0] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
          >
            {/* Top Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#161616]/15 bg-[#F7F6F0]/95 px-5 py-3.5 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F8330B] px-3 py-1 font-display text-[10.5px] uppercase tracking-wider text-white">
                  {article.primaryCategory}
                </span>
                <span className="text-[12px] font-semibold text-[#646464]">
                  Pratinjau Artikel • ekschool.id
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#161616] bg-[#FFFFFF] text-[#161616] transition-colors hover:bg-[#C8FF2E] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border-[2px] border-[#161616] bg-[#EDEBE1]">
                <SafeArticleImage
                  src={article.image}
                  alt={article.title}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium text-[#646464]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#CF2B09]" />
                  {formatIndonesianDate(article.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User size={14} className="text-[#CF2B09]" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#CF2B09]" />
                  {article.readMinutes} menit baca
                </span>
              </div>

              <h3
                id="preview-drawer-title"
                className="mt-3 font-display text-[24px] sm:text-[30px] leading-[1.14] text-[#161616]"
              >
                {article.title}
              </h3>

              <div className="mt-4 rounded-[16px] border border-[#161616]/12 bg-[#FFFFFF] p-4 sm:p-5">
                <p className="font-body text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#3D3D3D]">
                  {article.excerpt}
                </p>
              </div>

              {/* Categories Tags */}
              {article.categories.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {article.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-[#161616]/20 bg-[#EDEBE1] px-3 py-1 text-[11.5px] font-semibold text-[#161616]"
                    >
                      #{cat}
                    </span>
                  ))}
                </div>
              )}

              {/* Primary External Action + Copy Link */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#161616]/15 pt-5">
                <StickerButton
                  label="Baca Lengkap di Ekschool.id"
                  href={article.url}
                  external
                  size="md"
                  variant="lime"
                  className="w-full sm:w-auto"
                />

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-[#161616]/30 bg-[#FFFFFF] px-4 py-2.5 text-[13px] font-semibold text-[#161616] transition-colors hover:border-[#161616] hover:bg-[#EDEBE1] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[#CF2B09]" />
                      Tautan Disalin!
                    </>
                  ) : (
                    <>
                      <Link2 size={15} />
                      Salin Tautan
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
