"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { t, whatsappBookingText } from "@/lib/site";
import { settingsWhatsappUrl, type SiteSettingsData } from "@/lib/settings";
import type { Locale } from "@/content/types";
import { LOCALES } from "@/content/types";
import { StarMark, ZelligeBand } from "@/components/Motifs";
import { WhatsAppIcon } from "@/components/BrandIcons";

const LANGUAGE_NAMES: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  it: "Italiano",
  es: "Español",
  ar: "العربية",
};

export function Header({ locale, settings }: { locale: Locale; settings: SiteSettingsData }) {
  const t0 = t(locale);
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const switchLabel = { fr: "Choisir la langue", en: "Select language", it: "Seleziona lingua", es: "Elegir idioma", ar: "اختر اللغة" }[locale];
  const nav = [
    { href: `/${locale}`, label: t0.home },
    { href: `/${locale}/excursions`, label: t0.excursions },
    { href: `/${locale}/circuits`, label: t0.circuits },
    { href: `/${locale}/activities`, label: t0.activities },
    { href: `/${locale}/transfers`, label: t0.transfers },
    { href: `/${locale}/blog`, label: { fr: "Blog", en: "Blog", it: "Blog", es: "Blog", ar: "المدونة" }[locale] },
    { href: `/${locale}/faq`, label: t0.faq },
    { href: `/${locale}/contact`, label: t0.contact },
  ];

  function localePath(target: Locale): string {
    return pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${target}`) || `/${target}`;
  }

  useEffect(() => {
    if (!langOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLangOpen(false); };
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [langOpen]);

  return (
    <>
      <ZelligeBand size="sm" />
      <header className="relative z-50 border-b border-sand-dark bg-plaster/95 backdrop-blur-sm">
      <a className="skip-link" href="#main">{t0.skipToContent}</a>
      <div className="container-page flex min-h-18 items-center justify-between gap-4 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-3" aria-label={settings.brand}>
          <Image src={settings.logoUrl} alt={settings.brand} width={96} height={64} unoptimized priority className="h-12 w-auto object-contain" />
          <span className="font-display text-lg font-bold leading-tight tracking-tight text-indigo-deep sm:text-xl">
            {settings.brand}
            <span className="mt-0.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.28em] text-terracotta">
              <StarMark className="h-2 w-2 text-saffron" />Marrakech · 24/7
            </span>
          </span>
        </Link>

        <nav aria-label={{ fr: "Navigation principale", en: "Main navigation", it: "Navigazione principale", es: "Navegación principal", ar: "التنقل الرئيسي" }[locale]} className="hidden items-center gap-3.5 lg:flex xl:gap-5">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition hover:text-terracotta ${pathname === item.href ? "text-terracotta underline underline-offset-4" : "text-indigo-deep"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              aria-expanded={langOpen}
              aria-label={switchLabel}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-sand-dark px-2.5 py-2 text-xs font-semibold uppercase text-indigo-deep hover:bg-sand"
            >
              <Image src={`/flags/${locale}.svg`} alt="" width={22} height={15} unoptimized className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-black/10" />
              <span>{locale}</span>
              <span aria-hidden="true">▾</span>
            </button>
            {langOpen && (
              <ul aria-label={switchLabel} className="absolute end-0 top-full z-50 mt-1 min-w-44 rounded-lg border border-sand-dark bg-white py-1 shadow-lg">
                {LOCALES.map((code) => (
                  <li key={code}>
                    <Link
                      href={localePath(code)}
                      hrefLang={code}
                      aria-current={code === locale ? "true" : undefined}
                      onClick={() => setLangOpen(false)}
                      className={`flex min-h-10 items-center gap-2.5 px-3 text-sm ${code === locale ? "bg-sand font-bold text-terracotta" : "text-indigo-deep hover:bg-sand"}`}
                    >
                      <Image src={`/flags/${code}.svg`} alt="" width={22} height={15} unoptimized className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-black/10" />
                      <span>{LANGUAGE_NAMES[code]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <a href={settingsWhatsappUrl(settings, whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary hidden px-3 py-2 text-sm sm:inline-flex">
            <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
          </a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-nav" aria-label={{ fr: "Ouvrir le menu", en: "Open menu", it: "Apri il menu", es: "Abrir menú", ar: "فتح القائمة" }[locale]} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-sand-dark text-indigo-deep lg:hidden">
            <span aria-hidden="true" className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={{ fr: "Navigation mobile", en: "Mobile navigation", it: "Navigazione mobile", es: "Navegación móvil", ar: "تنقل الجوال" }[locale]} className="border-t border-sand-dark bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="min-h-11 flex items-center font-medium text-indigo-deep hover:text-terracotta">
                {item.label}
              </Link>
            ))}
            <a href={settingsWhatsappUrl(settings, whatsappBookingText(locale))} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3">
              <WhatsAppIcon className="h-4 w-4" />{t0.bookWhatsapp}
            </a>
          </div>
        </nav>
      )}
      </header>
    </>
  );
}
