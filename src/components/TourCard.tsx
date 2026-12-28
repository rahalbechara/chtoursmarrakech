import Image from "next/image";
import Link from "next/link";
import { priceLabel, t } from "@/lib/site";
import { tourPath } from "@/lib/data";
import type { Locale, TourData } from "@/content/types";

export function TourCard({ tour, locale, priority = false }: { tour: TourData; locale: Locale; priority?: boolean }) {
  const t0 = t(locale);
  const tr = tour.translations[locale];
  const hero = tour.images.find((i) => i.isPrimary) || tour.images[0];
  const duration = tour.durationDays === 1
    ? (tr.summary && tour.type === "EXCURSION" ? t0.fullDay : t0.day)
    : `${tour.durationDays} ${t0.days}`;

  return (
    <article className="card flex h-full flex-col">
      {hero ? (
        <Link href={tourPath(locale, tour)} className="relative block aspect-[3/2] overflow-hidden bg-sand-dark">
          <Image
            src={`/images/${hero.filename}`}
            alt={locale === "fr" ? hero.altFr : locale === "en" ? hero.altEn : locale === "it" ? hero.altIt : locale === "es" ? hero.altEs : hero.altAr}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition duration-300 hover:scale-[1.03]"
          />
        </Link>
      ) : (
        <Link href={tourPath(locale, tour)} aria-hidden="true" className="flex aspect-[3/2] items-center justify-center bg-sand-dark text-4xl text-terracotta/40">✦</Link>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-olive">{duration}</p>
        <h3 className="mt-1 text-lg font-bold">
          <Link href={tourPath(locale, tour)} className="hover:text-terracotta hover:underline">{tr.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{tr.summary}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-sand-dark pt-3">
          <span className="text-sm font-bold text-terracotta">{priceLabel(tour.minPrice, tour.priceBasis, locale)}</span>
          <Link href={tourPath(locale, tour)} className="text-sm font-semibold text-indigo-deep underline underline-offset-4 hover:text-terracotta">
            {t0.viewTours} →
          </Link>
        </div>
      </div>
    </article>
  );
}
