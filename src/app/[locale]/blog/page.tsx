import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedPosts, localizedPost, postKeywords, type BlogPostView, type BlogTranslationView } from "@/lib/blog";
import { getSiteSettings, settingsAddressLabel } from "@/lib/settings";
import { buildMetadata } from "@/lib/seo";
import { SITE, t } from "@/lib/site";
import { isLocale, LOCALES, type Locale } from "@/content/types";
import { OrnamentRule, StarMark, ZelligeBand } from "@/components/Motifs";

const COPY = {
  fr: { eyebrow: "Journal & conseils", title: "Le carnet de voyage", intro: "Conseils d’itinéraires, idées d’excursions et repères pratiques pour préparer votre séjour à Marrakech et au Maroc.", read: "Lire l’article", empty: "Aucun article publié pour le moment. Revenez bientôt ou contactez-nous pour préparer votre voyage.", tag: "Articles" },
  en: { eyebrow: "Journal & tips", title: "The travel journal", intro: "Itinerary tips, day-trip ideas and practical guidance for planning your stay in Marrakech and across Morocco.", read: "Read article", empty: "No articles published yet. Check back soon or contact us to plan your trip.", tag: "Posts" },
  it: { eyebrow: "Diario & consigli", title: "Il diario di viaggio", intro: "Consigli sugli itinerari, idee per escursioni e informazioni pratiche per preparare il soggiorno a Marrakech e in Marocco.", read: "Leggi l’articolo", empty: "Nessun articolo pubblicato al momento. Torna presto o contattaci per organizzare il viaggio.", tag: "Articoli" },
  es: { eyebrow: "Diario & consejos", title: "El diario de viaje", intro: "Consejos de itinerarios, ideas de excursiones y orientación práctica para preparar tu estancia en Marrakech y Marruecos.", read: "Leer artículo", empty: "Todavía no hay artículos publicados. Vuelve pronto o contáctanos para organizar tu viaje.", tag: "Artículos" },
  ar: { eyebrow: "مدونة ونصائح", title: "دفتر السفر", intro: "نصائح للمسارات، أفكار للرحلات اليومية ومعلومات عملية للتحضير لإقامتك في مراكش والمغرب.", read: "اقرأ المقال", empty: "لا توجد مقالات منشورة حالياً. عد قريباً أو تواصل معنا للتحضير لرحلتك.", tag: "المقالات" },
} as const;

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = COPY[locale];
  return buildMetadata({ locale, path: "/blog", title: `${c.title} | ${SITE.brand}`, description: c.intro, keywords: ["Marrakech travel blog", "Morocco itineraries", "excursions Marrakech", "CH Tours Marrakech"] });
}

function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const c = COPY[l];
  const t0 = t(l);
  const settings = await getSiteSettings();
  const posts: Array<{ post: BlogPostView; tr: BlogTranslationView }> = [];
  for (const post of await getPublishedPosts()) {
    const tr = localizedPost(post, l);
    if (tr) posts.push({ post, tr });
  }

  return (
    <>
      <ZelligeBand size="sm" />
      <div className="relative overflow-hidden border-b border-sand-dark">
        <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full border border-terracotta/10" />
        <div className="container-page relative py-10">
          <p className="eyebrow">{c.eyebrow} · {settings.brand} · {settingsAddressLabel(settings, l)}</p>
          <h1 className="section-title mt-3 text-4xl sm:text-5xl">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-muted">{c.intro}</p>
          <OrnamentRule className="mt-6" />
        </div>
      </div>

      <section className="container-page py-10">
        {posts.length === 0 ? (
          <div className="card p-8 text-center">
            <StarMark className="mx-auto h-6 w-6 text-saffron" />
            <p className="mt-3 text-muted">{c.empty}</p>
            <Link href={`/${l}/contact`} className="btn-primary mt-5">{t0.contact}</Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ post, tr }, i) => {
              const keywords = postKeywords(post, l);
              return (
                <article key={post.slug} className={`reveal card overflow-hidden ${i === 0 && posts.length > 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                  <Link href={`/${l}/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-sand-dark">
                    {post.coverImage ? (
                      <Image src={post.coverImage} alt={tr.title} width={800} height={500} unoptimized className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]" />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-indigo-deep to-zellige"><StarMark className="h-12 w-12 text-saffron" /></div>
                    )}
                  </Link>
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-terracotta">
                      {formatDate(post.publishedAt, l)}{post.author ? ` · ${post.author}` : ""}
                    </p>
                    <h2 className="mt-2 font-display text-xl font-bold">
                      <Link href={`/${l}/blog/${post.slug}`} className="hover:text-terracotta">{tr.title}</Link>
                    </h2>
                    <p className="mt-2 line-clamp-3 text-sm text-muted">{tr.excerpt}</p>
                    {keywords.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {keywords.slice(0, 3).map((kw) => <span key={kw} className="rounded-sm bg-sand px-2 py-0.5 text-[11px] font-medium text-indigo-deep">{kw}</span>)}
                      </div>
                    )}
                    <Link href={`/${l}/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-terracotta underline underline-offset-4">
                      {c.read} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
