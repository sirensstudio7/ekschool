export type CategoryKey =
  | "Semua"
  | "News"
  | "School Life"
  | "High School"
  | "Lifestyle"
  | "Food & Travel";

export interface NewsArticle {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  url: string;
  image: string;
  categories: string[];
  primaryCategory: string;
  filterBucket: Exclude<CategoryKey, "Semua">;
  publishedAt: string;
  author: string;
  readMinutes: number;
  isPopular?: boolean;
  rank?: number;
}

export interface EditorialStat {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  bg: string;
}

export interface MastheadMember {
  role: string;
  names: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
