"use client";

import React, { useRef } from "react";
import { ArrowUpRight, BookOpen, Compass, MapPin } from "lucide-react";
import type { CategoryKey, NewsArticle } from "@/types/news";
import { StickerWord } from "@/components/ui/MixedHeading";
import { SafeArticleImage } from "@/components/ui/SafeArticleImage";
import { ScallopedBadge, WavyEyebrow } from "@/components/ui/ScallopedShapes";
import { StickerButton } from "@/components/ui/StickerButton";

interface CategoryFoldersSectionProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onJumpToCategory: (category: CategoryKey) => void;
}

interface FolderConfig {
  id: string;
  tabLabel: string;
  tabWidth: number;
  tabOffsetLeft: number;
  isFirstTab: boolean;
  bg: string;
  titleLines: string[];
  stickerTop: string;
  stickerBottom: string;
  ctaLabel: string;
  targetCategory: CategoryKey;
  icon: React.ReactNode;
  tabIcon: React.ReactNode;
  items: NewsArticle[];
}

/**
 * Curved Manila folder tab SVG matching krackerz.com's smooth rounded shoulders
 * (54px tall, seamless join with the folder body below).
 */
function FolderTabShape({
  width,
  fill,
  isFirst,
}: {
  width: number;
  fill: string;
  isFirst: boolean;
}) {
  const h = 54;
  // First tab is flush with the left edge (straight left wall -> rounded top-left -> curved right shoulder)
  // Subsequent tabs have smooth curved shoulders on both left and right
  const path = isFirst
    ? `M 0 ${h} L 0 22 Q 0 0 22 0 L ${width - 42} 0 Q ${width - 22} 0 ${width - 14} 18 L ${width} ${h} Z`
    : `M 0 ${h} L 14 18 Q 22 0 42 0 L ${width - 42} 0 Q ${width - 22} 0 ${width - 14} 18 L ${width} ${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${h}`}
      width={width}
      height={h}
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <path d={path} fill={fill} />
    </svg>
  );
}

export function CategoryFoldersSection({
  articles,
  onSelectArticle,
  onJumpToCategory,
}: CategoryFoldersSectionProps) {
  const stackRef = useRef<HTMLDivElement | null>(null);

  const schoolItems = articles
    .filter((a) => a.filterBucket === "School Life" || a.filterBucket === "High School")
    .slice(0, 3);
  const bandungItems = articles
    .filter((a) => a.filterBucket === "News" || a.filterBucket === "Food & Travel")
    .slice(0, 3);
  const lifestyleItems = articles
    .filter((a) => a.filterBucket === "Lifestyle" || a.filterBucket === "Food & Travel")
    .slice(0, 3);

  const folders: FolderConfig[] = [
    {
      id: "school-life",
      tabLabel: "School Life & TKA",
      tabWidth: 256,
      tabOffsetLeft: 0,
      isFirstTab: true,
      bg: "#CF2B09",
      titleLines: ["SCHOOL LIFE", "& KAMPUS"],
      stickerTop: "SMA &",
      stickerBottom: "KAMPUS",
      ctaLabel: "Explore School Life",
      targetCategory: "School Life",
      icon: <BookOpen size={16} className="text-[#161616]" />,
      tabIcon: <BookOpen size={15} strokeWidth={2} className="shrink-0 opacity-90" />,
      items: schoolItems.length > 0 ? schoolItems : articles.slice(0, 3),
    },
    {
      id: "bandung-news",
      tabLabel: "Bandung & News",
      tabWidth: 236,
      tabOffsetLeft: 244,
      isFirstTab: false,
      bg: "#A52207",
      titleLines: ["BANDUNG", "& NEWS"],
      stickerTop: "BANDUNG",
      stickerBottom: "UPDATE",
      ctaLabel: "Explore News",
      targetCategory: "News",
      icon: <MapPin size={16} className="text-[#161616]" />,
      tabIcon: <MapPin size={15} strokeWidth={2} className="shrink-0 opacity-90" />,
      items: bandungItems.length > 0 ? bandungItems : articles.slice(3, 6),
    },
    {
      id: "lifestyle",
      tabLabel: "Lifestyle & Food",
      tabWidth: 236,
      tabOffsetLeft: 468,
      isFirstTab: false,
      bg: "#7C1A06",
      titleLines: ["LIFESTYLE", "& KULINER"],
      stickerTop: "GAYA",
      stickerBottom: "HIDUP",
      ctaLabel: "Explore Lifestyle",
      targetCategory: "Lifestyle",
      icon: <Compass size={16} className="text-[#161616]" />,
      tabIcon: <Compass size={15} strokeWidth={2} className="shrink-0 opacity-90" />,
      items: lifestyleItems.length > 0 ? lifestyleItems : articles.slice(6, 9),
    },
  ];

  // Clicking any side-by-side tab scrolls smoothly right to that folder's exact pin position
  const handleFocusFolder = (index: number) => {
    const container = stackRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const firstSlot = container.querySelector<HTMLElement>("[data-folder-slot]");
    const slotH = firstSlot?.getBoundingClientRect().height ?? 564;
    const totalTravel = Math.max(0, container.offsetHeight - slotH);
    const ratio = index / Math.max(1, folders.length - 1);
    const targetY = containerTop - 104 + totalTravel * ratio;

    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section id="rubrik" className="relative scroll-mt-20 bg-dot-grid py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header echoing Krackerz "CORE FEATURES / HOW YOU'LL [KRACK] YOUR CAREER" */}
        <div className="text-center">
          <WavyEyebrow variant="vermilion" rotate={-2}>
            RUBRIK UTAMA EKSCHOOL
          </WavyEyebrow>
          <h2 className="mt-5 font-display-tight uppercase text-[#161616] text-[36px] sm:text-[54px] md:text-[66px]">
            <span className="block">PILIH RUBRIK</span>
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <StickerWord rotate={2} variant="dark-lime" className="text-[0.72em]">
                FAVORITMU
              </StickerWord>
              <span>DI SINI</span>
            </span>
          </h2>
        </div>

        {/* Krackerz 1-to-1 Flush Sticky Manila Folder Stack:
            All 3 folders pin at the EXACT SAME top (104px), exact same width & height,
            with curved side-by-side tabs aligned on one flat horizontal baseline. */}
        <div
          ref={stackRef}
          className="relative mt-14 sm:mt-16 flex flex-col gap-10 md:gap-12"
        >
          {folders.map((folder, idx) => {
            const leadPhoto = folder.items[0];

            return (
              <div
                key={folder.id}
                id={`rubrik-folder-${idx}`}
                data-folder-slot
                className="pointer-events-none md:sticky md:top-[104px]"
                style={{ zIndex: 10 + idx }}
              >
                {/* Side-by-side Curved Manila Folder Tab Row */}
                <div className="pointer-events-none relative flex h-[54px] items-end">
                  <button
                    type="button"
                    onClick={() => handleFocusFolder(idx)}
                    style={{
                      width: `${folder.tabWidth}px`,
                      ["--tab-offset" as string]: `${folder.tabOffsetLeft}px`,
                    }}
                    className={`pointer-events-auto relative -mb-[1px] flex h-[54px] items-center justify-center gap-2 px-6 text-[14.5px] font-medium text-[#FFFFFF] transition-[filter] hover:brightness-110 cursor-pointer ${
                      folder.isFirstTab ? "" : "ml-4 md:ml-[var(--tab-offset)]"
                    }`}
                  >
                    <FolderTabShape
                      width={folder.tabWidth}
                      fill={folder.bg}
                      isFirst={folder.isFirstTab}
                    />
                    <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
                      {folder.tabIcon}
                      <span>{folder.tabLabel}</span>
                    </span>
                  </button>
                </div>

                {/* Folder Body — uniform height on desktop so stacked cards cover 100% flush */}
                <div
                  className={`pointer-events-auto relative p-6 sm:p-10 lg:px-12 lg:py-11 text-[#FFFFFF] md:min-h-[490px] lg:h-[510px] flex items-center ${
                    folder.isFirstTab
                      ? "rounded-tl-none rounded-tr-[24px] rounded-b-[24px]"
                      : "rounded-[24px]"
                  }`}
                  style={{ backgroundColor: folder.bg }}
                >
                  <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Left Column: Bold Stacked Display Title + Clean ✱ List + Acid-Lime CTA */}
                    <div className="lg:col-span-5 flex flex-col justify-between h-full">
                      <div>
                        <h3 className="font-display text-[34px] sm:text-[44px] lg:text-[46px] leading-[1.04] uppercase tracking-[-0.02em]">
                          {folder.titleLines.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </h3>

                        {/* Clean Krackerz-style ✱ asterisk list (no boxy pills) */}
                        <ul className="mt-6 space-y-3.5">
                          {folder.items.map((story) => (
                            <li key={story.id}>
                              <button
                                type="button"
                                onClick={() => onSelectArticle(story)}
                                className="group flex w-full items-start gap-2.5 text-left transition-colors cursor-pointer"
                              >
                                <span className="mt-[2px] shrink-0 text-[16px] leading-none text-white/95 group-hover:text-[#C8FF2E] transition-colors">
                                  ✱
                                </span>
                                <span className="flex-1 text-[15.5px] sm:text-[17px] font-normal leading-[1.35] text-white/95 group-hover:text-[#C8FF2E] group-hover:underline underline-offset-4 transition-colors line-clamp-2">
                                  {story.title}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8">
                        <StickerButton
                          label={folder.ctaLabel}
                          onClick={() => onJumpToCategory(folder.targetCategory)}
                          size="md"
                          variant="lime"
                        />
                      </div>
                    </div>

                    {/* Right Column: Large Crisp 6px White-Bordered Editorial Photo + Scalloped Acid-Lime Seal */}
                    {leadPhoto && (
                      <div className="lg:col-span-7">
                        <div
                          onClick={() => onSelectArticle(leadPhoto)}
                          className="group relative cursor-pointer"
                        >
                          {/* Overlapping Scalloped Acid-Lime Seal on top-right */}
                          <div className="absolute -right-2 top-5 sm:-right-4 sm:top-7 z-20 rotate-12 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                            <ScallopedBadge
                              size={84}
                              fill="#C8FF2E"
                              stroke="#161616"
                              strokeWidth={2.8}
                            >
                              <div className="flex flex-col items-center text-center leading-tight">
                                {folder.icon}
                                <span className="mt-0.5 font-display text-[8.5px] uppercase text-[#161616]">
                                  {folder.stickerTop}
                                </span>
                                <span className="font-display text-[8.5px] uppercase text-[#CF2B09]">
                                  {folder.stickerBottom}
                                </span>
                              </div>
                            </ScallopedBadge>
                          </div>

                          <div className="overflow-hidden rounded-[16px] border-[6px] border-[#FFFFFF] bg-[#161616]">
                            <div className="relative aspect-[16/10] w-full overflow-hidden">
                              <SafeArticleImage
                                src={leadPhoto.image}
                                alt={leadPhoto.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4 sm:p-5 flex items-end justify-between gap-3">
                                <p className="line-clamp-1 text-[14px] sm:text-[15px] font-semibold text-white">
                                  {leadPhoto.title}
                                </p>
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C8FF2E] text-[#161616]">
                                  <ArrowUpRight size={14} strokeWidth={2.75} />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
