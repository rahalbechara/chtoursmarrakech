import Image from "next/image";
import Link from "next/link";
import { priceLabel, t } from "@/lib/site";
import { tourPath } from "@/lib/data";
import { StarMark } from "@/components/Motifs";
import type { Locale, TourData } from "@/content/types";

export function TourCard({ tour, locale, priority = false }: { tour: TourData; locale: Locale; priority?: boolean }) {
  const t0 = t(locale);
  const tr = tour.translations[locale];
  const hero = tour.images.find((i) => i.isPrimary) || tour.images[0];
  const duration = tour.durationDays === 1
    ? (tr.summary && tour.type === "EXCURSION" ? t0.fullDay : t0.day)
    : `${tour.durationDays} ${t0.days}`;
  const href = tourPath(locale, tour);

  return (
    <article className="card group flex h-full flex-col">
      {hero ? (
        <Link href={href} className="relative block aspect-[3/2] overflow-hidden bg-sand-dark">
          <Image
            src={`/images/${hero.filename}`}
            alt={locale === "fr" ? hero.altFr : locale === "en" ? hero.altEn : locale === "it" ? hero.altIt : locale === "es" ? hero.altEs : hero.altAr}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.045]"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-indigo-deep/25 via-transparent to-transparent" />
          <span aria-hidden="true" className="absolute bottom-3 start-3 text-saffron drop-shadow"><StarMark className="h-4 w-4" /></span>
        </Link>
      ) : (
        <Link href={href} aria-hidden="true" className="flex aspect-[3/2] items-center justify-center bg-sand-dark text-4xl text-terracotta/40"><StarMark className="h-8 w-8" /></Link>
      )}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-olive">
          <StarMark className="h-2.5 w-2.5 text-saffron" />{duration}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug">
          <Link href={href} className="transition-colors hover:text-terracotta">{tr.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted">{tr.summary}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-sand-dark pt-3.5">
          <span className="text-sm font-bold text-terracotta">{priceLabel(tour.minPrice, tour.priceBasis, locale)}</span>
          <Link href={href} className="group/link inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-deep transition-colors hover:text-terracotta">
            {t0.viewTours}<span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
