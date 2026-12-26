"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";
import type { Locale } from "@/content/types";

type Choice = "accepted" | "denied" | null;
const KEY = "chtours-analytics-consent";

function loadAnalyticsOnce(loaded: boolean, setLoaded: (v: boolean) => void) {
  if (loaded || !SITE.ga4Id) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => { window.dataLayer.push(args); };
  window.gtag("js", new Date());
  window.gtag("config", SITE.ga4Id, { anonymize_ip: true });
  setLoaded(true);
}

export function ConsentAnalytics({ locale }: { locale: Locale }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY) as Choice;
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate consent choice from localStorage once on mount
      setChoice(saved);
      if (saved === "accepted") loadAnalyticsOnce(loaded, setLoaded);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  function loadAnalytics() {
    loadAnalyticsOnce(loaded, setLoaded);
  }

  function decide(value: "accepted" | "denied") {
    window.localStorage.setItem(KEY, value);
    setChoice(value);
    if (value === "accepted") loadAnalytics();
  }

  if (choice !== null) return null;
  return (
    <aside
      role="dialog"
      aria-label={locale === "fr" ? "Préférences de confidentialité" : "Privacy preferences"}
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-sand-dark bg-white p-4 shadow-lg"
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-muted">
          {locale === "fr"
            ? "Nous utilisons des cookies de mesure d’audience uniquement avec votre accord. Vos données ne sont pas utilisées à des fins publicitaires."
            : "We use analytics cookies only with your consent. Your data is not used for advertising."}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => decide("denied")} className="btn-secondary min-h-10 px-4 py-2 text-sm">
            {locale === "fr" ? "Refuser" : "Decline"}
          </button>
          <button type="button" onClick={() => decide("accepted")} className="btn-primary min-h-10 px-4 py-2 text-sm">
            {locale === "fr" ? "Accepter" : "Accept"}
          </button>
        </div>
      </div>
    </aside>
  );
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
