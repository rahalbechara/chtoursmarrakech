import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadTours, SITE_FAQS } from "@/lib/data";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { faqJsonLd } from "@/lib/jsonld";
import { addressLabel, SITE, t, whatsappBookingText, whatsappUrl } from "@/lib/site";
import { TourCard } from "@/components/TourCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { HeroParallax } from "@/components/HeroParallax";
import { OrnamentRule, SealBadge, StarMark, ZelligeBand } from "@/components/Motifs";
import { TripAdvisorOwl, WhatsAppIcon } from "@/components/BrandIcons";
import { isLocale, LOCALES, type Locale } from "@/content/types";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const l = locale as Locale;
  const meta = {
    fr: { title: "CH Tours Marrakech — Transferts aéroport, excursions & circuits privés", description: "Transfert privé depuis l’aéroport Marrakech Menara, excursions au départ de Marrakech et circuits sur mesure au Maroc. Service 24h/24 et 7j/7." },
    en: { title: "CH Tours Marrakech — Airport Transfers, Day Trips & Private Tours", description: "Private transfers from Marrakech Menara Airport, day trips from Marrakech and tailor-made tours across Morocco. 24/7 service." },
    it: { title: "CH Tours Marrakech — Transfer aeroporto, escursioni e tour privati", description: "Transfer privato dall'aeroporto Marrakech Menara, escursioni da Marrakech e tour su misura in Marocco. Servizio 24/7." },
    es: { title: "CH Tours Marrakech — Traslados al aeropuerto, excursiones y circuitos privados", description: "Traslado privado desde el aeropuerto Marrakech Menara, excursiones desde Marrakech y circuitos a medida por Marruecos. Servicio 24/7." },
    ar: { title: "CH Tours Marrakech — نقل المطار ورحلات يومية وجولات خاصة", description: "نقل خاص من مطار مراكش المنارة، رحلات يومية من مراكش وجولات مخصصة في المغرب. خدمة 24/7." },
  }[l];
  return buildMetadata({ locale: l, path: "/", title: meta.title, description: meta.description });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const t0 = t(l);
  const tours = await loadTours();
  const featured = (["ourika", "essaouira", "agafay-desert", "merzouga"] as const)
    .map((slug) => tours.find((x) => x.slug === slug))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const L = {
    heroTitle: { fr: "Transferts privés, excursions et circuits au départ de Marrakech", en: "Private transfers, day trips and tours from Marrakech", it: "Transfer privati, escursioni e tour da Marrakech", es: "Traslados privados, excursiones y circuitos desde Marrakech", ar: "خدمات نقل خاصة ورحلات يومية وجولات من مراكش" }[l],
    heroBody: {
      fr: "Votre partenaire de confiance pour le transport touristique à Marrakech : transferts privés depuis l’aéroport Marrakech Menara, excursions d’une journée, circuits multi-jours et activités dans le désert d’Agafay. Service confortable, ponctuel et disponible 24h/24.",
      en: "Your trusted partner for tourist transport in Marrakech: private transfers from Marrakech Menara Airport, day trips, multi-day tours and Agafay desert experiences. Comfortable, punctual service available 24/7.",
      it: "Il tuo partner di fiducia per il trasporto turistico a Marrakech: transfer privati dall'aeroporto Marrakech Menara, escursioni di un giorno, tour di più giorni ed esperienze nel deserto di Agafay. Servizio confortevole, puntuale e disponibile 24/7.",
      es: "Tu socio de confianza para el transporte turístico en Marrakech: traslados privados desde el aeropuerto Marrakech Menara, excursiones de un día, circuitos de varios días y experiencias en el desierto de Agafay. Servicio cómodo, puntual y disponible 24/7.",
      ar: "شريكك الموثوق للنقل السياحي في مراكش: نقل خاص من مطار مراكش المنارة، رحلات يومية، جولات متعددة الأيام وتجارب في صحراء أكفاي. خدمة مريحة ودقيقة ومتوفرة على مدار الساعة.",
    }[l],
    services: { fr: "Nos services", en: "Our services", it: "I nostri servizi", es: "Nuestros servicios", ar: "خدماتنا" }[l],
    transferTitle: { fr: "Transfert & navette", en: "Transfer & shuttle", it: "Transfer e navetta", es: "Traslado y shuttle", ar: "النقل والرحلات المكوكية" }[l],
    transferBody: { fr: "Transferts internes et externes, navettes aéroport / hôtel, voyage d’affaires, service VIP.", en: "Local and long-distance transfers, airport/hotel shuttles, business travel, VIP service.", it: "Transfer locali e a lunga distanza, navette aeroporto/hotel, viaggi d'affari, servizio VIP.", es: "Traslados locales y de larga distancia, shuttles aeropuerto/hotel, viajes de negocios, servicio VIP.", ar: "نقل محلي وبين المدن، خدمة مكوكية من/إلى المطار والفندق، رحلات عمل وخدمة VIP." }[l],
    benefitsTitle: { fr: "Nos avantages", en: "Benefits", it: "I nostri vantaggi", es: "Nuestras ventajas", ar: "مميزاتنا" }[l],
    benefitsBody: { fr: "Service 24h/24 et 7j/7, véhicules confortables, chauffeurs expérimentés, accueil à l’aéroport et en gare.", en: "24/7 service, comfortable vehicles, experienced drivers, airport and train station meet-and-greet.", it: "Servizio 24/7, veicoli confortevoli, autisti esperti, accoglienza in aeroporto e in stazione.", es: "Servicio 24/7, vehículos cómodos, conductores experimentados, recepción en aeropuerto y estación.", ar: "خدمة 24/7، مركبات مريحة، سائقون ذوو خبرة، واستقبال في المطار ومحطة القطار." }[l],
    tripsTitle: { fr: "Excursions & circuits", en: "Day trips & tours", it: "Escursioni e tour", es: "Excursiones y circuitos", ar: "رحلات يومية وجولات" }[l],
    tripsBody: { fr: "Meilleurs circuits et excursions. Organisez votre propre circuit à travers le royaume.", en: "The best tours and excursions. Plan your own tour across the kingdom.", it: "I migliori tour ed escursioni. Organizza il tuo tour personalizzato in tutto il Marocco.", es: "Los mejores circuitos y excursiones. Organiza tu propio circuito por todo el reino.", ar: "أفضل الجولات والرحلات. خطط جولتك الخاصة في أنحاء المملكة." }[l],
    pricingTitle: { fr: "Tarifs transparents", en: "Clear pricing", it: "Prezzi chiari", es: "Precios claros", ar: "أسعار واضحة" }[l],
    pricingBody: { fr: "La base du tarif (par personne, par groupe ou sur devis) est indiquée sur chaque fiche.", en: "Each page states the price basis clearly (per person, per group or on request).", it: "Ogni pagina indica chiaramente la base del prezzo (a persona, per gruppo o su richiesta).", es: "Cada página indica claramente la base del precio (por persona, por grupo o a consultar).", ar: "توضح كل صفحة أساس السعر بوضوح (للشخص، للمجموعة أو حسب الطلب)." }[l],
    discover: { fr: "Découvrez nos excursions privées au départ de Marrakech", en: "Discover our private day trips from Marrakech", it: "Scopri le nostre escursioni private da Marrakech", es: "Descubre nuestras excursiones privadas desde Marrakech", ar: "اكتشف رحلاتنا اليومية الخاصة من مراكش" }[l],
    activitiesTitle: { fr: "Activités & expériences", en: "Activities & experiences", it: "Attività ed esperienze", es: "Actividades y experiencias", ar: "أنشطة وتجارب" }[l],
    circuitsTitle: { fr: "Les meilleurs circuits privés", en: "The best private tours", it: "I migliori tour privati", es: "Los mejores circuitos privados", ar: "أفضل الجولات الخاصة" }[l],
    question: { fr: "Une question précise ?", en: "Have a specific question?", it: "Hai una domanda specifica?", es: "¿Tienes una pregunta específica?", ar: "هل لديك سؤال محدد؟" }[l],
  };
  const faqs = SITE_FAQS.map((f) => ({
    q: l === "fr" ? f.qFr : l === "en" ? f.qEn : l === "it" ? f.qIt : l === "es" ? f.qEs : f.qAr,
    a: l === "fr" ? f.aFr : l === "en" ? f.aEn : l === "it" ? f.aIt : l === "es" ? f.aEs : f.aAr,
  }));
  const services = [
    [L.transferTitle, L.transferBody],
    [L.benefitsTitle, L.benefitsBody],
    [L.tripsTitle, L.tripsBody],
    [L.pricingTitle, L.pricingBody],
  ];

  return (
    <>
      <ZelligeBand />
      {faqJsonLd(faqs) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd(faqs)) }} />}

      {/* Editorial hero: arch-framed photography + brass seal */}
      <section className="relative overflow-hidden border-b border-sand-dark">
        <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 h-96 w-96 rounded-full border border-terracotta/10 sm:h-[30rem] sm:w-[30rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 h-80 w-80 rounded-full border border-saffron/15 sm:h-[26rem] sm:w-[26rem]" />
        <ScrollReveal className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="eyebrow">{SITE.brand} · {addressLabel(l)}</p>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[3.35rem]">
              {L.heroTitle}
            </h1>
            <span aria-hidden="true" className="mt-6 block h-[3px] w-20 rounded-full bg-gradient-to-r from-terracotta via-saffron to-transparent" />
            <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">{L.heroBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappUrl(whatsappBookingText(l))} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
              </a>
              <Link href={`/${l}/contact`} className="btn-secondary">{t0.contact}</Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-sand-dark pt-5 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-indigo-deep">
                <StarMark className="h-4 w-4 text-saffron" />
                {SITE.verifiedRating.value}/5 · {SITE.verifiedRating.count} {t0.reviews}
              </span>
              <span className="inline-flex items-center gap-2 text-muted"><TripAdvisorOwl className="h-5 w-5 shrink-0" />{t0.verifiedOnTripadvisor}</span>
              <span className="hidden h-4 w-px bg-sand-dark sm:inline-block" />
              <span className="inline-flex items-center gap-2 text-olive font-medium">
                <StarMark className="h-3 w-3 text-olive" />{t0.hours}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] w-full">
              <div aria-hidden="true" className="absolute inset-x-3 -bottom-3 top-3 rounded-t-[48%] border border-terracotta/25" />
              <div className="arch-frame absolute inset-0 bg-sand-dark shadow-[0_18px_45px_rgba(30,43,58,0.14)]">
                <HeroParallax>
                  {featured[0]?.images[0] && (
                    <Image
                      src={`/images/${featured[0].images[0].filename}`}
                      alt={l === "fr" ? featured[0].images[0].altFr : l === "en" ? featured[0].images[0].altEn : l === "it" ? featured[0].images[0].altIt : l === "es" ? featured[0].images[0].altEs : featured[0].images[0].altAr}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover scale-105"
                    />
                  )}
                </HeroParallax>
                <span aria-hidden="true" className="absolute bottom-4 start-4 text-saffron"><StarMark className="h-6 w-6" /></span>
                <span aria-hidden="true" className="absolute bottom-4 end-4 text-white/80"><StarMark className="h-4 w-4" /></span>
              </div>
            </div>
            <SealBadge className="absolute -bottom-5 -start-4 rotate-[-9deg] sm:-start-8" />
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-14">
        <ScrollReveal>
          <p className="eyebrow">{L.services}</p>
          <h2 className="section-title mt-3">{L.services}</h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-x-10 gap-y-0 border-y border-sand-dark sm:grid-cols-2">
          {services.map(([title, body], i) => (
            <ScrollReveal key={title} delay={i * 70}>
              <div className="group flex gap-4 border-b border-sand-dark/80 py-7 sm:odd:pe-8 sm:even:ps-8 lg:odd:pe-12">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-terracotta/35 font-display text-sm font-bold text-terracotta transition-colors group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{body}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <OrnamentRule className="mt-12" />
      </section>

      <section className="container-page py-6">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t0.excursions}</p>
              <h2 className="section-title mt-3">{L.discover}</h2>
            </div>
            <Link href={`/${l}/excursions`} className="group inline-flex items-center gap-2 border-b border-terracotta pb-1 text-sm font-semibold text-terracotta hover:border-saffron">
              {t0.viewTours}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "EXCURSION").slice(0, 6).map((tour, i) => (
              <TourCard key={tour.slug} tour={tour} locale={l} priority={i === 0} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Deep-indigo craft band breaks the page rhythm */}
      <div className="mt-14">
        <ZelligeBand tone="dark" />
        <div className="bg-indigo-deep text-sand">
          <div className="container-page flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <StarMark className="h-8 w-8 shrink-0 text-saffron" />
              <p className="font-display text-xl text-white sm:text-2xl">{L.benefitsTitle} · {SITE.brand}</p>
            </div>
            <a href={whatsappUrl(whatsappBookingText(l))} target="_blank" rel="noopener noreferrer" className="btn-primary bg-saffron text-indigo-deep hover:bg-[#c88b2d] border-saffron">
              <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
            </a>
          </div>
        </div>
        <ZelligeBand tone="dark" />
      </div>

      <section className="container-page py-14">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t0.activities}</p>
              <h2 className="section-title mt-3">{L.activitiesTitle}</h2>
            </div>
            <Link href={`/${l}/activities`} className="group inline-flex items-center gap-2 border-b border-terracotta pb-1 text-sm font-semibold text-terracotta hover:border-saffron">
              {t0.viewTours}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "ACTIVITY").map((tour) => <TourCard key={tour.slug} tour={tour} locale={l} />)}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-6">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t0.circuits}</p>
              <h2 className="section-title mt-3">{L.circuitsTitle}</h2>
            </div>
            <Link href={`/${l}/circuits`} className="group inline-flex items-center gap-2 border-b border-terracotta pb-1 text-sm font-semibold text-terracotta hover:border-saffron">
              {t0.viewTours}<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tours.filter((x) => x.type === "CIRCUIT").map((tour) => <TourCard key={tour.slug} tour={tour} locale={l} />)}
          </div>
        </ScrollReveal>
      </section>

      <section className="container-page py-14">
        <ScrollReveal>
          <p className="eyebrow">{t0.faq}</p>
          <h2 className="section-title mt-3">{t0.faq}</h2>
          <div className="mt-8 divide-y divide-sand-dark border-y border-sand-dark">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-indigo-deep marker:hidden">
                  {f.q}
                  <span aria-hidden="true" className="shrink-0 font-body text-xl font-normal text-terracotta transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm text-muted">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            {L.question}{" "}
            <Link href={`/${l}/contact`} className="font-semibold text-terracotta underline underline-offset-4">{t0.contact}</Link>
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
