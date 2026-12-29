import { TOURS } from "@/content/tours.data";
import { LOCALES, type Locale, type TourData, type TourType } from "@/content/types";

export const CATEGORY_PATH: Record<TourType, string> = {
  EXCURSION: "excursions",
  CIRCUIT: "circuits",
  ACTIVITY: "activities",
  TRANSFER: "transfers",
};

export const SITE_FAQS = [
  {
    qFr: "Comment réserver avec CH Tours Marrakech ?",
    qEn: "How do I book with CH Tours Marrakech?",
    qIt: "Come prenotare con CH Tours Marrakech?",
    qEs: "¿Cómo reservar con CH Tours Marrakech?",
    qAr: "كيف يمكنني الحجز مع CH Tours Marrakech؟",
    aFr: "Utilisez le formulaire de réservation, écrivez-nous à contact@chtoursmarrakech.com ou envoyez un message WhatsApp au +212 641295041. Nous confirmons les disponibilités et le devis avant votre voyage.",
    aEn: "Use the booking form, email contact@chtoursmarrakech.com or send a WhatsApp message to +212 641295041. We confirm availability and the quote before your trip.",
    aIt: "Usa il modulo di prenotazione, scrivici a contact@chtoursmarrakech.com o invia un messaggio WhatsApp al +212 641295041. Confermiamo disponibilità e preventivo prima del viaggio.",
    aEs: "Usa el formulario de reserva, escríbenos a contact@chtoursmarrakech.com o envía un mensaje de WhatsApp al +212 641295041. Confirmamos disponibilidad y presupuesto antes del viaje.",
    aAr: "استخدم نموذج الحجز، أو راسلنا على contact@chtoursmarrakech.com، أو أرسل رسالة عبر واتساب إلى +212 641295041. نؤكد التوفر والعرض قبل رحلتك.",
  },
  {
    qFr: "Êtes-vous disponibles 24h/24 et 7j/7 ?",
    qEn: "Are you available 24/7?",
    qIt: "Siete disponibili 24 ore su 24, 7 giorni su 7?",
    qEs: "¿Estáis disponibles 24 horas al día, 7 días a la semana?",
    qAr: "هل خدمتكم متاحة على مدار الساعة طوال أيام الأسبوع؟",
    aFr: "Oui, notre service est disponible 24h/24 et 7j/7, y compris pour les accueils à l’aéroport Marrakech Menara et en gare.",
    aEn: "Yes, our service is available 24/7, including airport and train station meet-and-greet in Marrakech.",
    aIt: "Sì, il nostro servizio è disponibile 24/7, incluso l’accoglienza all’aeroporto Marrakech Menara e in stazione.",
    aEs: "Sí, nuestro servicio está disponible 24/7, incluida la recepción en el aeropuerto Marrakech Menara y en la estación.",
    aAr: "نعم، خدمتنا متاحة 24/7، بما في ذلك الاستقبال في مطار مراكش المنارة ومحطة القطار.",
  },
  {
    qFr: "Les prix affichés sont-ils par personne ou par groupe ?",
    qEn: "Are the displayed prices per person or per group?",
    qIt: "I prezzi indicati sono a persona o per gruppo?",
    qEs: "¿Los precios indicados son por persona o por grupo?",
    qAr: "هل الأسعار المعروضة للشخص أم للمجموعة؟",
    aFr: "Chaque fiche indique clairement la base du tarif : par personne, par groupe (ou par véhicule) ou sur devis. Les frais de transfert ou options éventuels sont précisés sur la fiche.",
    aEn: "Each tour page states the price basis clearly: per person, per group (or per vehicle), or on request. Any transfer fees or options are listed on the page.",
    aIt: "Ogni pagina indica chiaramente la base del prezzo: a persona, per gruppo (o per veicolo) o su richiesta. Eventuali costi di transfer o opzioni sono indicati nella pagina.",
    aEs: "Cada página indica claramente la base del precio: por persona, por grupo (o por vehículo) o a consultar. Cualquier coste de traslado u opciones se indican en la página.",
    aAr: "توضح كل صفحة أساس السعر بوضوح: للشخص، للمجموعة (أو للمركبة) أو حسب الطلب. تُرصد أي رسوم نقل أو خيارات إضافية في الصفحة.",
  },
  {
    qFr: "Quelles sont les conditions d’annulation ?",
    qEn: "What is the cancellation policy?",
    qIt: "Quali sono le condizioni di cancellazione?",
    qEs: "¿Cuáles son las condiciones de cancelación?",
    qAr: "ما هي شروط الإلغاء؟",
    aFr: "Pour les circuits, un acompte de 30 % est demandé au moment de la réservation et le solde le jour de l’activité avant le départ. Les conditions détaillées d’annulation sont à confirmer lors du devis.",
    aEn: "For multi-day tours, a 30% deposit is requested at booking and the balance on the day of departure. Full cancellation terms are confirmed with your quote.",
    aIt: "Per i tour di più giorni è richiesto un acconto del 30% alla prenotazione e il saldo il giorno della partenza. Le condizioni dettagliate di cancellazione vengono confermate con il preventivo.",
    aEs: "Para los circuitos de varios días se solicita un anticipo del 30% al reservar y el resto el día de la salida. Las condiciones detalladas de cancelación se confirman con el presupuesto.",
    aAr: "بالنسبة للجولات متعددة الأيام، يُطلب عربون 30% عند الحجز والباقي يوم الانطلاق قبل البدء. تُؤكد شروط الإلغاء التفصيلية مع عرض السعر.",
  },
  {
    qFr: "Proposez-vous des excursions privées et sur mesure ?",
    qEn: "Do you offer private and tailor-made tours?",
    qIt: "Offrite escursioni private e su misura?",
    qEs: "¿Ofrecéis excursiones privadas y a medida?",
    qAr: "هل تقدمون رحلات يومية خاصة ومخصصة؟",
    aFr: "Oui. CH Tours Marrakech organise des transferts privés, des excursions d’une journée et des circuits sur mesure à travers le Maroc.",
    aEn: "Yes. CH Tours Marrakech arranges private transfers, day trips and tailor-made tours across Morocco.",
    aIt: "Sì. CH Tours Marrakech organizza transfer privati, escursioni di un giorno e tour su misura in tutto il Marocco.",
    aEs: "Sí. CH Tours Marrakech organiza traslados privados, excursiones de un día y circuitos a medida por todo Marruecos.",
    aAr: "نعم. تنظم CH Tours Marrakech خدمات نقل خاصة ورحلات يومية وجولات مخصصة في أنحاء المغرب.",
  },
] as const;

export function getTourBySlug(slug: string): TourData | undefined {
  return TOURS.find((x) => x.slug === slug);
}

export function getTours(type?: TourType): TourData[] {
  return type ? TOURS.filter((x) => x.type === type) : TOURS;
}

export function getRelatedTours(tour: TourData): TourData[] {
  return tour.related
    .map((slug) => getTourBySlug(slug))
    .filter((x): x is TourData => Boolean(x))
    .slice(0, 3);
}

export function tourPath(locale: Locale, tour: Pick<TourData, "type" | "slug">): string {
  return `/${locale}/${CATEGORY_PATH[tour.type]}/${tour.slug}`;
}

export function listingPath(locale: Locale, type: TourType): string {
  return `/${locale}/${CATEGORY_PATH[type]}`;
}

export function allTourPaths(): Array<{ locale: Locale; type: TourType; slug: string }> {
  return TOURS.flatMap((tour) => LOCALES.map((locale) => ({ locale, type: tour.type, slug: tour.slug })));
}

/** Optional MySQL override: populated by the admin panel when DATABASE_URL is configured. */
export async function getToursFromDatabase(): Promise<TourData[] | null> {
  if (!process.env.DATABASE_URL) return null;
  try {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();
    const rows = await prisma.tour.findMany({
      where: { included: true },
      include: { translations: true, images: true, itinerary: true, faqs: true },
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    await prisma.$disconnect();
    if (!rows.length) return null;
    return rows.map((r) => {
      const fr = r.translations.find((x) => x.locale === "fr");
      const en = r.translations.find((x) => x.locale === "en");
      const fallback = TOURS.find((x) => x.slug === r.slug);
      const asArray = (v: unknown): string[] => Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
      return {
        slug: r.slug,
        type: r.type as TourType,
        durationDays: r.durationDays ?? 1,
        minPrice: r.minPrice === null ? null : Number(r.minPrice),
        currency: "EUR",
        priceBasis: (r.priceBasis as TourData["priceBasis"]) ?? "ON_REQUEST",
        priceNoteFr: fallback?.priceNoteFr ?? null,
        priceNoteEn: fallback?.priceNoteEn ?? null,
        priceNoteIt: fallback?.priceNoteIt ?? fallback?.priceNoteEn ?? null,
        priceNoteEs: fallback?.priceNoteEs ?? fallback?.priceNoteEn ?? null,
        priceNoteAr: fallback?.priceNoteAr ?? fallback?.priceNoteEn ?? null,
        departurePointFr: r.departurePoint ?? fallback?.departurePointFr ?? "",
        departurePointEn: r.departurePoint ?? fallback?.departurePointEn ?? "",
        departurePointIt: fallback?.departurePointIt ?? r.departurePoint ?? fallback?.departurePointEn ?? "",
        departurePointEs: fallback?.departurePointEs ?? r.departurePoint ?? fallback?.departurePointEn ?? "",
        departurePointAr: fallback?.departurePointAr ?? r.departurePoint ?? fallback?.departurePointEn ?? "",
        cancellationTermsFr: r.cancellationTerms ?? null,
        cancellationTermsEn: r.cancellationTerms ?? null,
        cancellationTermsIt: fallback?.cancellationTermsIt ?? null,
        cancellationTermsEs: fallback?.cancellationTermsEs ?? null,
        cancellationTermsAr: fallback?.cancellationTermsAr ?? null,
        priceTableFr: fallback?.priceTableFr,
        priceTableEn: fallback?.priceTableEn,
        priceTableIt: fallback?.priceTableIt ?? fallback?.priceTableEn,
        priceTableEs: fallback?.priceTableEs ?? fallback?.priceTableEn,
        priceTableAr: fallback?.priceTableAr ?? fallback?.priceTableEn,
        translations: {
          fr: {
            name: fr?.name ?? fallback?.translations.fr.name ?? r.slug,
            summary: fr?.summary ?? "",
            description: fr?.description.split("\n\n").filter(Boolean) ?? [],
            inclusions: asArray(fr?.inclusions),
            exclusions: asArray(fr?.exclusions),
            faqs: fallback?.translations.fr.faqs ?? [],
            seoTitle: fr?.seoTitle ?? fr?.name ?? r.slug,
            seoDesc: fr?.seoDesc ?? fr?.summary ?? "",
          },
          en: {
            name: en?.name ?? fallback?.translations.en.name ?? r.slug,
            summary: en?.summary ?? "",
            description: en?.description.split("\n\n").filter(Boolean) ?? [],
            inclusions: asArray(en?.inclusions),
            exclusions: asArray(en?.exclusions),
            faqs: fallback?.translations.en.faqs ?? [],
            seoTitle: en?.seoTitle ?? en?.name ?? r.slug,
            seoDesc: en?.seoDesc ?? en?.summary ?? "",
          },
          it: fallback?.translations.it ?? fallback?.translations.en ?? { name: r.slug, summary: "", description: [], inclusions: [], exclusions: [], faqs: [], seoTitle: r.slug, seoDesc: "" },
          es: fallback?.translations.es ?? fallback?.translations.en ?? { name: r.slug, summary: "", description: [], inclusions: [], exclusions: [], faqs: [], seoTitle: r.slug, seoDesc: "" },
          ar: fallback?.translations.ar ?? fallback?.translations.en ?? { name: r.slug, summary: "", description: [], inclusions: [], exclusions: [], faqs: [], seoTitle: r.slug, seoDesc: "" },
        },
        itinerary: r.itinerary.map((d, i) => {
          const fb = fallback?.itinerary?.[i];
          return {
            day: d.day,
            titleFr: d.titleFr, titleEn: d.titleEn, titleIt: fb?.titleIt ?? d.titleEn, titleEs: fb?.titleEs ?? d.titleEn, titleAr: fb?.titleAr ?? d.titleEn,
            bodyFr: d.bodyFr, bodyEn: d.bodyEn, bodyIt: fb?.bodyIt ?? d.bodyEn, bodyEs: fb?.bodyEs ?? d.bodyEn, bodyAr: fb?.bodyAr ?? d.bodyEn,
          };
        }),
        images: r.images.map((im) => {
          const fb = fallback?.images.find((x) => x.filename === im.filename);
          return {
            src: `/images/${im.filename}`, filename: im.filename,
            altFr: im.altFr, altEn: im.altEn, altIt: fb?.altIt ?? im.altEn, altEs: fb?.altEs ?? im.altEn, altAr: fb?.altAr ?? im.altEn, isPrimary: im.isPrimary,
          };
        }),
        related: fallback?.related ?? [],
      };
    });
  } catch {
    return null;
  }
}

export async function loadTours(): Promise<TourData[]> {
  return (await getToursFromDatabase()) ?? TOURS;
}

export async function loadTour(slug: string): Promise<TourData | undefined> {
  const tours = await loadTours();
  return tours.find((x) => x.slug === slug);
}
