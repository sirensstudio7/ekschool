"use client";

import React from "react";
import { ArrowUpRight, Search, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { TRENDING_TAGS } from "@/data/fallback-news";
import { formatIndonesianDate } from "@/lib/ekschool";
import type { CategoryKey, NewsArticle } from "@/types/news";
import { ScriptWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { WavyEyebrow } from "@/components/ui/ScallopedShapes";
import { SlotRollText } from "@/components/ui/SlotRollText";
import { StickerButton } from "@/components/ui/StickerButton";

const CATEGORIES: CategoryKey[] = [
  "Semua",
  "News",
  "School Life",
  "High School",
  "Lifestyle",
  "Food & Travel",
];

interface NewsFeedGridSectionProps {
  articles: NewsArticle[];
  activeCategory: CategoryKey;
  searchQuery: string;
  onCategoryChange: (cat: CategoryKey) => void;
  onSearchChange: (q: string) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export function NewsFeedGridSection({
  articles,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onSelectArticle,
}: NewsFeedGridSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = articles.filter((article) => {
    const matchesCat =
      activeCategory === "Semua" || article.filterBucket === activeCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    const haystack = `${article.title} ${article.excerpt} ${article.categories.join(" ")}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const visibleArticles = filtered.slice(0, 9);

  return (
    <section id="berita" className="relative scroll-mt-20 bg-[#F7F6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Header echoing Krackerz #pricing style */}
        <div className="text-center">
          <WavyEyebrow variant="vermilion" rotate={-2}>
            SEMUA BERITA EKSCHOOL
          </WavyEyebrow>
          <h2 className="mt-5 font-display-tight uppercase text-[#161616] text-[36px] sm:text-[54px] md:text-[66px]">
            UPDATE <ScriptWord className="text-[#F8330B]">terkini</ScriptWord> DARI EKSCHOOL
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] font-body text-[15px] sm:text-[17px] text-[#3D3D3D]">
            Filter rubrik favoritmu atau cari topik hangat seputar sekolah, Bandung, dan gaya hidup.
          </p>
        </div>

        {/* Krackerz-Style Pill Toggle Switch Bar + Search Pill */}
        <div className="mt-9 flex flex-col items-center gap-4">
          <div
            role="tablist"
            aria-label="Filter kategori berita"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[28px] border-[1.5px] border-[#161616] bg-[#FFFFFF] p-1.5 kracker-shadow"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`relative rounded-full px-4 py-2 text-[13.5px] sm:text-[14px] font-semibold transition-colors cursor-pointer ${
                    isActive ? "text-[#161616]" : "text-[#3D3D3D] hover:text-[#161616]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-[#161616] bg-[#C8FF2E]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input Pill */}
          <div className="relative w-full max-w-[440px]">
            <Search
              size={16}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#646464]"
            />
            <input
              id="ekschool-news-search"
              name="q"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari berita: Bandung, TKA, Ramadan, SMA..."
              aria-label="Cari berita Ekschool"
              className="w-full rounded-full border-[1.5px] border-[#161616]/25 bg-[#FFFFFF] py-2.5 pl-11 pr-10 text-[14px] text-[#161616] placeholder:text-[#646464] focus:border-[#161616] focus:outline-none focus:ring-2 focus:ring-[#C8FF2E]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => onSearchChange("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#EDEBE1] p-1 text-[#161616] hover:bg-[#C8FF2E] cursor-pointer"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Real Trending Topics from ekschool.id */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#161616] px-3 py-1 text-[11px] font-display uppercase tracking-wider text-[#FFFFFF]">
              <Sparkles size={11} className="text-[#C8FF2E]" />
              Trending:
            </span>
            {TRENDING_TAGS.map((tag) => {
              const active = searchQuery.toLowerCase() === tag.query.toLowerCase();
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    onCategoryChange("Semua");
                    onSearchChange(active ? "" : tag.query);
                  }}
                  className={`rounded-full border px-3 py-1 text-[12px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "border-[#161616] bg-[#C8FF2E] text-[#161616]"
                      : "border-[#161616]/20 bg-[#FFFFFF] text-[#161616] hover:border-[#161616] hover:bg-[#C8FF2E]"
                  }`}
                >
                  #{tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modular 3-Column Bento / News Card Grid */}
        {visibleArticles.length === 0 ? (
          <div className="mt-12 rounded-[20px] border-[1.5px] border-dashed border-[#161616]/30 bg-[#FFFFFF] p-10 text-center">
            <p className="font-display text-[20px] uppercase text-[#161616]">
              Belum ada berita untuk filter ini
            </p>
            <p className="mt-2 text-[14.5px] text-[#646464]">
              Coba kata kunci lain atau tampilkan semua berita terbaru dari Ekschool.id.
            </p>
            <div className="mt-5">
              <StickerButton
                label="Reset Filter"
                onClick={() => {
                  onCategoryChange("Semua");
                  onSearchChange("");
                }}
                size="sm"
                variant="lime"
              />
            </div>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleArticles.map((article, idx) => {
                // Card #2 in default unfiltered view gets Krackerz's signature deep burgundy featured card
                const isSpotlight =
                  activeCategory === "Semua" && !normalizedQuery && idx === 1;

                if (isSpotlight) {
                  return (
                    <motion.article
                      layout
                      key={article.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => onSelectArticle(article)}
                      className="group relative flex flex-col justify-between rounded-[22px] border-[2.5px] border-[#161616] bg-[#580D14] p-5 text-[#FFFFFF] outline-[3px] outline-dashed outline-[#580D14]/40 outline-offset-4 kracker-shadow-lg transition-transform duration-300 hover:-translate-y-1.5 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F8330B] px-3 py-1 font-display text-[10.5px] uppercase tracking-wider text-white">
                            <Sparkles size={11} />
                            Wajib Baca
                          </span>
                          <span className="text-[12px] text-[#F7F6F0]/75">
                            {formatIndonesianDate(article.publishedAt)}
                          </span>
                        </div>

                        <div className="mt-4 relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border-[3px] border-[#FFFFFF]/90">
                          <SafeArticleImage
                            src={article.image}
                            alt={article.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <h3 className="mt-4 font-display text-[20px] leading-[1.18] text-[#FFFFFF] group-hover:text-[#C8FF2E] transition-colors">
                          {article.title}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 font-body text-[14.5px] leading-relaxed text-[#F7F6F0]/80">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between">
                        <span className="text-[12px] font-medium text-[#C8FF2E]">
                          {article.primaryCategory} • {article.readMinutes} mnt
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#C8FF2E] px-3 py-1.5 font-display text-[11.5px] uppercase text-[#161616]">
                          <SlotRollText>Baca</SlotRollText>
                          <ArrowUpRight size={13} strokeWidth={2.75} />
                        </span>
                      </div>
                    </motion.article>
                  );
                }

                return (
                  <motion.article
                    layout
                    key={article.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => onSelectArticle(article)}
                    className="group flex flex-col justify-between rounded-[18px] border-[1.5px] border-[#161616]/15 bg-[#FFFFFF] p-4 kracker-shadow transition-all duration-300 hover:-translate-y-1 hover:border-[#161616] cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#EDEBE1]">
                        <SafeArticleImage
                          src={article.image}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#161616] px-2.5 py-1 font-display text-[10px] uppercase tracking-wider text-[#C8FF2E]">
                          {article.primaryCategory}
                        </span>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2 text-[12px] font-medium text-[#646464]">
                        <span>{formatIndonesianDate(article.publishedAt)}</span>
                        <span>•</span>
                        <span>{article.readMinutes} mnt baca</span>
                      </div>

                      <h3 className="mt-2 text-[18px] font-bold leading-[1.3] text-[#161616] group-hover:text-[#CF2B09] transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-body text-[14px] leading-relaxed text-[#3D3D3D]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#161616]/10 flex items-center justify-between">
                      <span className="text-[12.5px] font-medium text-[#646464]">
                        {article.author}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#161616]/20 bg-[#F7F6F0] px-3 py-1 text-[12px] font-bold text-[#161616] transition-colors group-hover:border-[#161616] group-hover:bg-[#C8FF2E]">
                        <SlotRollText>Baca</SlotRollText>
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Footer link to full archive on ekschool.id */}
        <div className="mt-12 text-center">
          <StickerButton
            label="Lihat Arsip Lengkap di Ekschool.id"
            href="https://ekschool.id/"
            external
            size="md"
            variant="cream"
          />
        </div>
      </div>
    </section>
  );
}
