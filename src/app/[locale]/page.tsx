import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadTours, SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { faqJsonLd } from "@/lib/jsonld";
import { SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import { TourCard } from "@/components/TourCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroParallax } from "@/components/HeroParallax";
import type { Locale } from "@/content/types";

export async function generateStaticParams() {
  return [{ locale: "fr" }, { locale: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = (locale === "en" ? "en" : "fr") as Locale;
  return buildMetadata({
    locale: l,
    path: "/",
    title: l === "fr"
      ? "CH Tours Marrakech — Transferts aéroport, excursions & circuits privés"
      : "CH Tours Marrakech — Airport Transfers, Day Trips & Private Tours",
    description: l === "fr"
      ? "Transfert privé depuis l’aéroport Marrakech Menara, excursions au départ de Marrakech et circuits sur mesure au Maroc. Service 24h/24 et 7j/7."
      : "Private transfers from Marrakech Menara Airport, day trips from Marrakech and tailor-made tours across Morocco. 24/7 service.",
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  const l = locale as Locale;
  const t0 = t(l);
  const tours = await loadTours();
  const featured = (["ourika", "essaouira", "agafay-desert", "merzouga"] as const)
    .map((slug) => tours.find((x) => x.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const faqs = SITE_FAQS.map((f) => ({ q: l === "fr" ? f.qFr : f.qEn, a: l === "fr" ? f.aFr : f.aEn }));

  return (
    <>
      {faqJsonLd(faqs) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />}
      <section className="border-b border-sand-dark bg-gradient-to-br from-sand via-white to-sand-dark">
        <ScrollReveal className="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-terracotta">{SITE.brand} · {SITE.address}</p>
            <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
              {l === "fr"
                ? "Transferts privés, excursions et circuits au départ de Marrakech"
                : "Private transfers, day trips and tours from Marrakech"}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              {l === "fr"
                ? "Votre partenaire de confiance pour le transport touristique à Marrakech : transferts privés depuis l’aéroport Marrakech Menara, excursions d’une journée et circuits sur mesure à travers le Maroc."
                : "Your trusted partner for tourist transport in Marrakech: private transfers from Marrakech Menara Airport, day trips and tailor-made tours across Morocco."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappUrl(whatsappBookingText(l))} target="_blank" rel="noopener noreferrer" className="btn-primary">{t0.bookWhatsapp}</a>
              <Link href={`/${l}/contact`} className="btn-secondary">{t0.contact}</Link>
            </div>
            <p className="mt-5 text-sm font-medium text-olive">
              ⭐ {SITE.verifiedRating.value}/5 · {SITE.verifiedRating.count} {t0.reviews} — {t0.verifiedOnTripadvisor}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <HeroParallax>
              {featured[0]?.images[0] && (
                <Image
                  src={`/images/${featured[0].images[0].filename}`}
                  alt={l === "fr" ? featured[0].images[0].altFr : featured[0].images[0].altEn}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              )}
            </HeroParallax>
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-14">
        <ScrollReveal>
          <h2 className="text-2xl font-bold sm:text-3xl">
            {l === "fr" ? "Nos services" : "Our services"}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [l === "fr" ? "Transfert & navette" : "Transfer & shuttle", l === "fr" ? "Transferts internes et externes, navettes aéroport / hôtel, voyage d’affaires, service VIP." : "Local and long-distance transfers, airport/hotel shuttles, business travel, VIP service."],
              [l === "fr" ? "Nos avantages" : "Benefits", l === "fr" ? "Service 24h/24 et 7j/7, véhicules confortables, chauffeurs expérimentés, accueil à l’aéroport et en gare." : "24/7 service, comfortable vehicles, experienced drivers, airport and train station meet-and-greet."],
              [l === "fr" ? "Excursions & circuits" : "Day trips & tours", l === "fr" ? "Meilleurs circuits et excursions. Organisez votre propre circuit à travers le royaume." : "The best tours and excursions. Plan your own tour across the kingdom."],
              [l === "fr" ? "Tarifs transparents" : "Clear pricing", l === "fr" ? "La base du tarif (par personne, par groupe ou sur devis) est indiquée sur chaque fiche." : "Each page states the price basis clearly (per person, per group or on request)."],
            ].map(([title, body]) => (
              <div key={title} className="card p-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-6">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-3xl">
              {l === "fr" ? "Découvrez nos excursions privées au départ de Marrakech" : "Discover our private day trips from Marrakech"}
            </h2>
            <Link href={`/${l}/excursions`} className="font-semibold text-terracotta underline underline-offset-4">{t0.viewTours} →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "EXCURSION").slice(0, 6).map((tour, i) => (
              <TourCard key={tour.slug} tour={tour} locale={l} priority={i === 0} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-10">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-3xl">{l === "fr" ? "Activités & expériences" : "Activities & experiences"}</h2>
            <Link href={`/${l}/activities`} className="font-semibold text-terracotta underline underline-offset-4">{t0.viewTours} →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "ACTIVITY").map((tour) => <TourCard key={tour.slug} tour={tour} locale={l} />)}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-10">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-bold sm:text-3xl">{l === "fr" ? "Les meilleurs circuits privés" : "The best private tours"}</h2>
            <Link href={`/${l}/circuits`} className="font-semibold text-terracotta underline underline-offset-4">{t0.viewTours} →</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "CIRCUIT").map((tour) => <TourCard key={tour.slug} tour={tour} locale={l} />)}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-10">
        <ScrollReveal>
          <h2 className="text-2xl font-bold sm:text-3xl">{t0.faq}</h2>
          <div className="mt-6 divide-y divide-sand-dark rounded-xl border border-sand-dark bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="p-5">
                <summary className="cursor-pointer font-semibold text-indigo-deep">{f.q}</summary>
                <p className="mt-3 text-sm text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            {l === "fr" ? "Une question précise ?" : "Have a specific question?"}{" "}
            <Link href={`/${l}/contact`} className="font-semibold text-terracotta underline underline-offset-4">{t0.contact}</Link>
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
