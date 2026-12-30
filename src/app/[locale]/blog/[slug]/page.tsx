import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPost, getPublishedPosts, localizedPost, postKeywords } from "@/lib/blog";
import { getSiteSettings, settingsAddressLabel, settingsWhatsappUrl } from "@/lib/settings";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { SITE, t, whatsappBookingText } from "@/lib/site";
import { isLocale, LOCALES, type Locale } from "@/content/types";
import { OrnamentRule, StarMark, ZelligeBand } from "@/components/Motifs";
import { BlogBody } from "@/components/BlogBody";
import { WhatsAppIcon } from "@/components/BrandIcons";

const COPY = {
  fr: { blog: "Blog", keywords: "Mots-clés", more: "À lire aussi", back: "Tous les articles", ctaTitle: "Prêt à partir ?", ctaBody: "Parlons de votre itinéraire sur mesure au départ de Marrakech." },
  en: { blog: "Blog", keywords: "Keywords", more: "More articles", back: "All articles", ctaTitle: "Ready to go?", ctaBody: "Let's talk about your tailor-made itinerary from Marrakech." },
  it: { blog: "Blog", keywords: "Parole chiave", more: "Altri articoli", back: "Tutti gli articoli", ctaTitle: "Pronto a partire?", ctaBody: "Parliamo del tuo itinerario su misura da Marrakech." },
  es: { blog: "Blog", keywords: "Palabras clave", more: "Más artículos", back: "Todos los artículos", ctaTitle: "¿Listo para salir?", ctaBody: "Hablemos de tu itinerario a medida desde Marrakech." },
  ar: { blog: "المدونة", keywords: "الكلمات المفتاحية", more: "مقالات أخرى", back: "كل المقالات", ctaTitle: "جاهز للانطلاق؟", ctaBody: "لنتحدث عن مسار رحلتك المخصص من مراكش." },
} as const;

export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.flatMap((post) => LOCALES.map((locale) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const l = locale as Locale;
  const post = await getPublishedPost(slug);
  const tr = post ? localizedPost(post, l) : null;
  if (!post || !tr) return {};
  return buildMetadata({
    locale: l,
    path: `/blog/${slug}`,
    title: tr.seoTitle || `${tr.title} | ${SITE.brand}`,
    description: tr.seoDesc || tr.excerpt,
    image: post.coverImage || undefined,
    keywords: postKeywords(post, l),
    type: "article",
    publishedTime: post.publishedAt.toISOString(),
  });
}

function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

export default async function BlogArticlePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const post = await getPublishedPost(slug);
  const tr = post ? localizedPost(post, l) : null;
  if (!post || !tr) notFound();

  const c = COPY[l];
  const t0 = t(l);
  const settings = await getSiteSettings();
  const keywords = postKeywords(post, l);
  const more = (await getPublishedPosts())
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ post: p, tr: localizedPost(p, l) }))
    .filter((x): x is { post: typeof post; tr: NonNullable<typeof tr> } => Boolean(x.tr))
    .slice(0, 3);

  return (
    <>
      <ZelligeBand size="sm" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogPostingJsonLd(post, tr, l, settings)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${SITE.url}/${l}` },
        { name: c.blog, url: `${SITE.url}/${l}/blog` },
        { name: tr.title, url: `${SITE.url}/${l}/blog/${post.slug}` },
      ])) }} />
      <div className="relative overflow-hidden border-b border-sand-dark">
        <div className="container-page relative py-10">
          <nav aria-label="Breadcrumb" className="mb-5 inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
            <Link href={`/${l}`} className="hover:text-terracotta">{t0.home}</Link>
            <StarMark className="h-2.5 w-2.5 text-saffron" />
            <Link href={`/${l}/blog`} className="hover:text-terracotta">{c.blog}</Link>
          </nav>
          <p className="eyebrow">{formatDate(post.publishedAt, l)}{post.author ? ` · ${post.author}` : ""} · {settings.brand} · {settingsAddressLabel(settings, l)}</p>
          <h1 className="mt-4 max-w-4xl section-title text-3xl sm:text-5xl">{tr.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted">{tr.excerpt}</p>
          <OrnamentRule className="mt-6" />
        </div>
      </div>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_300px]">
        <article>
          {post.coverImage && (
            <div className="mb-8 aspect-[16/9] overflow-hidden rounded-xl bg-sand-dark">
              <Image src={post.coverImage} alt={tr.title} width={1200} height={675} unoptimized priority className="h-full w-full object-cover" />
            </div>
          )}
          <BlogBody body={tr.body} />
          {keywords.length > 0 && (
            <div className="mt-10 border-t border-sand-dark pt-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">{c.keywords}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {keywords.map((kw) => <span key={kw} className="rounded-sm border border-sand-dark bg-white px-2.5 py-1 text-xs font-medium text-indigo-deep">{kw}</span>)}
              </div>
            </div>
          )}
          <div className="mt-8">
            <Link href={`/${l}/blog`} className="text-sm font-bold text-terracotta underline underline-offset-4">← {c.back}</Link>
          </div>
        </article>

        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="font-display text-xl font-bold">{c.ctaTitle}</h2>
            <p className="mt-2 text-sm text-muted">{c.ctaBody}</p>
            <a href={settingsWhatsappUrl(settings, whatsappBookingText(l, tr.title))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full text-sm">
              <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
            </a>
            <Link href={`/${l}/contact`} className="btn-secondary mt-2 w-full text-sm">{t0.contact}</Link>
          </div>
          {more.length > 0 && (
            <div className="card p-6">
              <h2 className="font-display text-lg font-bold">{c.more}</h2>
              <ul className="mt-3 space-y-3 text-sm">
                {more.map(({ post: p, tr: otherTr }) => (
                  <li key={p.slug} className="border-b border-sand-dark pb-3 last:border-0 last:pb-0">
                    <Link href={`/${l}/blog/${p.slug}`} className="font-semibold text-indigo-deep hover:text-terracotta hover:underline">{otherTr.title}</Link>
                    <p className="text-xs text-muted">{formatDate(p.publishedAt, l)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
