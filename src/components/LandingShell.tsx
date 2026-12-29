"use client";

import React, { useCallback, useState } from "react";
import type { CategoryKey, NewsArticle } from "@/types/news";
import { CategoryFoldersSection } from "@/components/sections/CategoryFoldersSection";
import { CommunityFaqSection } from "@/components/sections/CommunityFaqSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { Navbar } from "@/components/sections/Navbar";
import { NewsFeedGridSection } from "@/components/sections/NewsFeedGridSection";
import { TrendingIndexSection } from "@/components/sections/TrendingIndexSection";
import { VoicesSection } from "@/components/sections/VoicesSection";
import { ArticlePreviewDrawer } from "@/components/ui/ArticlePreviewDrawer";

interface LandingShellProps {
  articles: NewsArticle[];
  popular: NewsArticle[];
  feedSource: "live" | "fallback";
}

export function LandingShell({
  articles,
  popular,
  feedSource,
}: LandingShellProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const scrollToFeed = useCallback(() => {
    const target = document.getElementById("berita");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleJumpToCategory = useCallback(
    (category: CategoryKey) => {
      setSearchQuery("");
      setActiveCategory(category);
      scrollToFeed();
    },
    [scrollToFeed]
  );

  // Pick a strong lead story + two contrasting School/High School duel stories
  const leadArticle = articles[0] ?? popular[0];
  const duelCandidates = [
    articles.find((a) => a.filterBucket === "School Life" && a.id !== leadArticle.id),
    articles.find((a) => a.filterBucket === "High School" && a.id !== leadArticle.id),
  ].filter((a): a is NewsArticle => Boolean(a));

  const duelArticles =
    duelCandidates.length === 2
      ? duelCandidates
      : articles.filter((a) => a.id !== leadArticle.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#161616]">
      <Navbar />

      <main>
        <HeroSection
          articles={articles}
          feedSource={feedSource}
          onSelectArticle={setSelectedArticle}
        />

        {leadArticle && (
          <FeaturedSection
            leadArticle={leadArticle}
            duelArticles={duelArticles}
            onSelectArticle={setSelectedArticle}
          />
        )}

        <CategoryFoldersSection
          articles={articles}
          onSelectArticle={setSelectedArticle}
          onJumpToCategory={handleJumpToCategory}
        />

        <NewsFeedGridSection
          articles={articles}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSelectArticle={setSelectedArticle}
        />

        <TrendingIndexSection
          popular={popular}
          latestFallback={articles}
          onSelectArticle={setSelectedArticle}
        />

        <VoicesSection popular={popular} onSelectArticle={setSelectedArticle} />

        <CommunityFaqSection />
      </main>

      <FooterSection />

      <ArticlePreviewDrawer
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </div>
  );
}
