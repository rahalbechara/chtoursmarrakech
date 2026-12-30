import { cache } from "react";
import { getPrisma } from "./db";
import type { Locale } from "@/content/types";

export type BlogTranslationView = {
  locale: Locale;
  title: string;
  excerpt: string;
  body: string;
  seoTitle: string;
  seoDesc: string;
  seoKeywords: string[];
};

export type BlogPostView = {
  id: number;
  slug: string;
  publishedAt: Date;
  author: string | null;
  coverImage: string | null;
  keywords: string[];
  translations: Partial<Record<Locale, BlogTranslationView>>;
};

export function parseKeywords(raw?: string | null): string[] {
  return Array.from(new Set(
    (raw || "")
      .split(/[,\n]/)
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 20)
  ));
}

function mapPost(row: {
  id: number;
  slug: string;
  publishedAt: Date;
  author: string | null;
  coverImage: string | null;
  keywords: string | null;
  translations: Array<{
    locale: string;
    title: string;
    excerpt: string;
    body: string;
    seoTitle: string | null;
    seoDesc: string | null;
    seoKeywords: string | null;
  }>;
}): BlogPostView {
  const translations: Partial<Record<Locale, BlogTranslationView>> = {};
  for (const tr of row.translations) {
    translations[tr.locale as Locale] = {
      locale: tr.locale as Locale,
      title: tr.title,
      excerpt: tr.excerpt,
      body: tr.body,
      seoTitle: tr.seoTitle || "",
      seoDesc: tr.seoDesc || "",
      seoKeywords: parseKeywords(tr.seoKeywords),
    };
  }
  return {
    id: row.id,
    slug: row.slug,
    publishedAt: row.publishedAt,
    author: row.author,
    coverImage: row.coverImage,
    keywords: parseKeywords(row.keywords),
    translations,
  };
}

export const getPublishedPosts = cache(async (): Promise<BlogPostView[]> => {
  const prisma = getPrisma();
  if (!prisma) return [];
  try {
    const rows = await prisma.blogPost.findMany({
      where: { published: true },
      include: { translations: true },
      orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
    });
    return rows.map(mapPost);
  } catch {
    return [];
  }
});

export async function getPublishedPost(slug: string): Promise<BlogPostView | null> {
  return (await getPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

export function localizedPost(post: BlogPostView, locale: Locale): BlogTranslationView | null {
  return post.translations[locale] ?? post.translations.fr ?? post.translations.en ?? null;
}

export function postKeywords(post: BlogPostView, locale: Locale): string[] {
  const tr = localizedPost(post, locale);
  return Array.from(new Set([...(tr?.seoKeywords ?? []), ...post.keywords]));
}
