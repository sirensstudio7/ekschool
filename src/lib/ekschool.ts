import { FALLBACK_ARTICLES, POPULAR_ARTICLES } from "@/data/fallback-news";
import type { CategoryKey, NewsArticle } from "@/types/news";

interface WpTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

interface WpPostRaw {
  id: number;
  slug: string;
  link: string;
  date: string;
  title?: { rendered?: string };
  excerpt?: { rendered?: string };
  content?: { rendered?: string };
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
    "wp:term"?: WpTerm[][];
  };
}

const NAMED_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
  "&hellip;": "…",
  "&ndash;": "–",
  "&mdash;": "—",
  "&lsquo;": "‘",
  "&rsquo;": "’",
  "&ldquo;": "“",
  "&rdquo;": "”",
};

export function decodeHtmlEntities(input: string): string {
  if (!input) return "";
  const withoutTags = input.replace(/<[^>]*>/g, " ");
  const decoded = withoutTags
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(
      /&(?:amp|lt|gt|quot|#039|apos|nbsp|hellip|ndash|mdash|lsquo|rsquo|ldquo|rdquo);/g,
      (entity) => NAMED_ENTITIES[entity] ?? entity
    );
  return decoded.replace(/\s+/g, " ").trim();
}

export function resolveFilterBucket(
  categories: string[]
): Exclude<CategoryKey, "Semua"> {
  const lower = categories.map((c) => c.toLowerCase());
  if (lower.some((c) => c.includes("high school"))) return "High School";
  if (lower.some((c) => c.includes("school") || c.includes("campus") || c.includes("beasiswa"))) {
    return "School Life";
  }
  if (lower.some((c) => c.includes("food") || c.includes("travel"))) return "Food & Travel";
  if (lower.some((c) => c.includes("lifestyle") || c.includes("film") || c.includes("music"))) {
    return "Lifestyle";
  }
  return "News";
}

function pickPrimaryCategory(categories: string[]): string {
  const specific = categories.find((c) => c.toLowerCase() !== "news");
  return specific ?? categories[0] ?? "News";
}

function estimateReadMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.min(8, Math.round(words / 180) + 2));
}

function mapWordPressPosts(posts: WpPostRaw[]): NewsArticle[] {
  return posts
    .map((post, idx): NewsArticle | null => {
      const title = decodeHtmlEntities(post.title?.rendered ?? "");
      if (!title) return null;

      const excerptRaw = decodeHtmlEntities(post.excerpt?.rendered ?? "");
      const excerpt =
        excerptRaw.length > 165 ? `${excerptRaw.slice(0, 162).trim()}…` : excerptRaw;

      const terms = (post._embedded?.["wp:term"] ?? [])
        .flat()
        .filter((t) => t.taxonomy === "category")
        .map((t) => decodeHtmlEntities(t.name));
      const categories = terms.length > 0 ? terms : ["News"];

      const embeddedImage = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
      const fallbackImage =
        FALLBACK_ARTICLES[idx % FALLBACK_ARTICLES.length]?.image ??
        "https://ekschool.id/wp-content/uploads/2026/12/jadwal-tka-2027-siswa.jpg";

      const rawAuthor = post._embedded?.author?.[0]?.name?.trim();
      const author =
        !rawAuthor || rawAuthor.toLowerCase().startsWith("admin")
          ? "Redaksi Ekschool"
          : rawAuthor;

      return {
        id: post.id,
        slug: post.slug,
        title,
        excerpt: excerpt || "Baca berita lengkap dan ulasan terbaru hanya di Ekschool.id.",
        url: post.link,
        image: embeddedImage || fallbackImage,
        categories,
        primaryCategory: pickPrimaryCategory(categories),
        filterBucket: resolveFilterBucket(categories),
        publishedAt: post.date,
        author,
        readMinutes: estimateReadMinutes(decodeHtmlEntities(post.content?.rendered ?? excerpt)),
      };
    })
    .filter((item): item is NewsArticle => item !== null);
}

export async function getEkschoolFeed(): Promise<{
  articles: NewsArticle[];
  popular: NewsArticle[];
  source: "live" | "fallback";
}> {
  try {
    const res = await fetch(
      "https://ekschool.id/wp-json/wp/v2/posts?per_page=18&_embed=1",
      {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(4500),
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!res.ok) {
      throw new Error(`Ekschool WP API responded ${res.status}`);
    }

    const raw = (await res.json()) as WpPostRaw[];
    const mapped = mapWordPressPosts(raw);

    if (mapped.length < 6) {
      throw new Error("Insufficient live articles");
    }

    return {
      articles: mapped,
      popular: POPULAR_ARTICLES,
      source: "live",
    };
  } catch {
    return {
      articles: FALLBACK_ARTICLES,
      popular: POPULAR_ARTICLES,
      source: "fallback",
    };
  }
}

const ID_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export function formatIndonesianDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Terbaru";
  const day = d.getDate();
  const month = ID_MONTHS[d.getMonth()] ?? "";
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}
