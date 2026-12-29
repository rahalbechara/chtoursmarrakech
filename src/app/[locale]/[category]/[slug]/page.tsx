import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_PATH, getTours, loadTour, SITE_FAQS, tourPath } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { breadcrumbJsonLd, faqJsonLd, tourJsonLd } from "@/lib/jsonld";
import { priceLabel, SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import { TourCard } from "@/components/TourCard";
import { isLocale, LOCALES, type Locale, type TourData } from "@/content/types";
import { OrnamentRule, StarMark, ZelligeBand } from "@/components/Motifs";
import { WhatsAppIcon } from "@/components/BrandIcons";

export async function generateStaticParams() {
  return getTours().flatMap((tour) => LOCALES.map((locale) => ({
    locale,
    category: CATEGORY_PATH[tour.type],
    slug: tour.slug,
  })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string; slug: string }> }): Promise<Metadata> {
  const { locale, category, slug } = await params;
  if (!isLocale(locale)) return {};
  const l = locale as Locale;
  const tour = await loadTour(slug);
  if (!tour || CATEGORY_PATH[tour.type] !== category) return {};
  const tr = tour.translations[l];
  return buildMetadata({
    locale: l,
    path: `/${category}/${slug}`,
    title: tr.seoTitle,
    description: tr.seoDesc,
    image: tour.images[0] ? `/images/${tour.images[0].filename}` : undefined,
  });
}

export default async function TourDetailPage({ params }: { params: Promise<{ locale: string; category: string; slug: string }> }) {
  const { locale, category, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const tour = await loadTour(slug);
  if (!tour || CATEGORY_PATH[tour.type] !== category) notFound();

  const t0 = t(l);
  const tr = tour.translations[l];
  const otherIndex = (LOCALES.indexOf(l) + 1) % LOCALES.length;
  const other: Locale = LOCALES[otherIndex];
  const canonical = `${SITE.url}${tourPath(l, tour)}`;
  const pick = <T,>(fr: T, en: T, it: T, es: T, ar: T) => l === "fr" ? fr : l === "en" ? en : l === "it" ? it : l === "es" ? es : ar;
  const faqs = [...tr.faqs, ...SITE_FAQS.slice(0, 2).map((f) => ({
    q: l === "fr" ? f.qFr : l === "en" ? f.qEn : l === "it" ? f.qIt : l === "es" ? f.qEs : f.qAr,
    a: l === "fr" ? f.aFr : l === "en" ? f.aEn : l === "it" ? f.aIt : l === "es" ? f.aEs : f.aAr,
  }))];
  const priceTable = pick(tour.priceTableFr, tour.priceTableEn, tour.priceTableIt, tour.priceTableEs, tour.priceTableAr);
  const related = tour.related.map((s) => getTours().find((x) => x.slug === s)).filter((x): x is TourData => Boolean(x));
  const durationLabel = tour.durationDays === 1 ? t0.fullDay : `${tour.durationDays} ${t0.days}`;
  const departure = pick(tour.departurePointFr, tour.departurePointEn, tour.departurePointIt, tour.departurePointEs, tour.departurePointAr);
  const cancellation = pick(tour.cancellationTermsFr, tour.cancellationTermsEn, tour.cancellationTermsIt, tour.cancellationTermsEs, tour.cancellationTermsAr);
  const priceNote = pick(tour.priceNoteFr, tour.priceNoteEn, tour.priceNoteIt, tour.priceNoteEs, tour.priceNoteAr);

  return (
    <>
      <ZelligeBand size="sm" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(tourJsonLd(tour, l)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd([
        { name: t0.home, url: `${SITE.url}/${l}` },
        { name: category === "excursions" ? t0.excursions : category === "circuits" ? t0.circuits : category === "activities" ? t0.activities : t0.transfers, url: `${SITE.url}/${l}/${category}` },
        { name: tr.name, url: canonical },
      ])) }} />
      {faqJsonLd(faqs) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />}

      <div className="relative overflow-hidden border-b border-sand-dark">
        <div aria-hidden="true" className="pointer-events-none absolute -end-20 -top-20 h-72 w-72 rounded-full border border-saffron/20" />
        <div className="container-page relative py-10">
          <nav aria-label="Breadcrumb" className="mb-5 inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
            <Link href={`/${l}`} className="hover:text-terracotta">{t0.home}</Link>
            <StarMark className="h-2.5 w-2.5 text-saffron" />
            <Link href={`/${l}/${category}`} className="hover:text-terracotta">{category === "excursions" ? t0.excursions : category === "circuits" ? t0.circuits : category === "activities" ? t0.activities : t0.transfers}</Link>
            <StarMark className="h-2.5 w-2.5 text-saffron" />
            <span className="text-terracotta">{tr.name}</span>
          </nav>
          <h1 className="max-w-4xl section-title text-3xl sm:text-5xl">{tr.name}</h1>
          <p className="mt-6 max-w-3xl text-lg text-muted">{tr.summary}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={whatsappUrl(whatsappBookingText(l, tr.name))} target="_blank" rel="noopener noreferrer" className="btn-primary"><WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}</a>
            <Link href={`/${l}/contact?tour=${tour.slug}`} className="btn-secondary">{t0.book}</Link>
            <Link href={tourPath(other, tour)} hrefLang={other} className="text-xs font-bold uppercase tracking-widest text-terracotta underline underline-offset-4">
              {other.toUpperCase()}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          {tour.images.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {tour.images.map((im, i) => (
                <div key={im.filename} className={`relative overflow-hidden rounded-xl bg-sand-dark ${i === 0 ? "aspect-[3/2] sm:col-span-2" : "aspect-[3/2]"}`}>
                  <Image
                    src={`/images/${im.filename}`}
                    alt={pick(im.altFr, im.altEn, im.altIt, im.altEs, im.altAr)}
                    fill
                    priority={i === 0}
                    sizes={i === 0 ? "(max-width: 1024px) 100vw, 70vw" : "(max-width: 640px) 100vw, 35vw"}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="prose-local mt-10">
            {tr.description.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <OrnamentRule className="my-8" />

          {tour.itinerary.length > 0 && (
            <section className="mt-10" aria-labelledby="itinerary-title">
              <p className="eyebrow">{t0.itinerary}</p>
              <h2 id="itinerary-title" className="section-title mt-3 text-2xl">{t0.itinerary}</h2>
              <ol className="mt-5 space-y-4">
                {tour.itinerary.map((day) => (
                  <li key={day.day} className="card p-5">
                    <h3 className="text-lg font-bold">{pick(day.titleFr, day.titleEn, day.titleIt, day.titleEs, day.titleAr)}</h3>
                    <p className="mt-2 text-sm text-muted">{pick(day.bodyFr, day.bodyEn, day.bodyIt, day.bodyEs, day.bodyAr)}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {(tr.inclusions.length > 0 || tr.exclusions.length > 0) && (
            <section className="mt-10 grid gap-6 sm:grid-cols-2" aria-label={t0.included}>
              {tr.inclusions.length > 0 && (
                <div className="card p-5">
                  <h2 className="text-lg font-bold text-olive">✓ {t0.included}</h2>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                    {tr.inclusions.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              )}
              {tr.exclusions.length > 0 && (
                <div className="card p-5">
                  <h2 className="text-lg font-bold text-terracotta">✕ {t0.notIncluded}</h2>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
                    {tr.exclusions.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {priceTable && (
            <section className="mt-10" aria-labelledby="price-table-title">
              <p className="eyebrow">{t0.price}</p>
              <h2 id="price-table-title" className="section-title mt-3 text-2xl">{{ fr: "Tarifs par parcours et groupe", en: "Rates by course and group", it: "Tariffe per percorso e gruppo", es: "Tarifas por recorrido y grupo", ar: "الأسعار حسب المسار والمجموعة" }[l]}</h2>
              <div className="mt-4 overflow-x-auto rounded-xl border border-sand-dark bg-white">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {priceTable.map((row, r) => (
                      <tr key={r} className={r === 0 ? "bg-sand font-semibold" : "border-t border-sand-dark"}>
                        {row.map((cell, c) => <th key={c} scope={r === 0 ? "col" : undefined} className="px-3 py-2.5 font-medium">{cell}</th>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="mt-10" aria-labelledby="faq-title">
            <p className="eyebrow">{t0.faq}</p>
            <h2 id="faq-title" className="section-title mt-3 text-2xl">{t0.faq}</h2>
            <div className="mt-6 divide-y divide-sand-dark border-y border-sand-dark">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-indigo-deep marker:hidden">
                    {f.q}
                    <span aria-hidden="true" className="shrink-0 font-body text-xl font-normal text-terracotta transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-title">
              <p className="eyebrow">{t0.related}</p>
              <h2 id="related-title" className="section-title mt-3 text-2xl">{t0.related}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((x) => <TourCard key={x.slug} tour={x} locale={l} />)}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-olive">{t0.price}</p>
            <p className="mt-1 text-2xl font-bold text-terracotta">{priceLabel(tour.minPrice, tour.priceBasis, l)}</p>
            {priceNote && <p className="mt-2 text-xs text-muted">{priceNote}</p>}
            <dl className="mt-5 space-y-3 border-t border-sand-dark pt-4 text-sm">
              <div><dt className="font-semibold text-indigo-deep">{t0.duration}</dt><dd className="text-muted">{durationLabel}</dd></div>
              <div><dt className="font-semibold text-indigo-deep">{t0.departure}</dt><dd className="text-muted">{departure}</dd></div>
              {cancellation && <div><dt className="font-semibold text-indigo-deep">{{ fr: "Paiement & conditions", en: "Payment & terms", it: "Pagamento e condizioni", es: "Pago y condiciones", ar: "الدفع والشروط" }[l]}</dt><dd className="text-muted">{cancellation}</dd></div>}
            </dl>
            <a href={whatsappUrl(whatsappBookingText(l, tr.name))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 w-full"><WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}</a>
            <Link href={`/${l}/contact?tour=${tour.slug}`} className="btn-secondary mt-3 w-full">{{ fr: "Formulaire de réservation", en: "Booking form", it: "Modulo di prenotazione", es: "Formulario de reserva", ar: "نموذج الحجز" }[l]}</Link>
            <p className="mt-4 text-xs text-muted">
              ⭐ {SITE.verifiedRating.value}/5 · {SITE.verifiedRating.count} {t0.reviews} — {t0.verifiedOnTripadvisor}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
