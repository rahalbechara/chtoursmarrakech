"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/types";
import type { TrackingSettings } from "@/lib/settings";

type Choice = "accepted" | "denied" | null;
const KEY = "chtours-analytics-consent";

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[] };
type Pintrk = ((...args: unknown[]) => void) & { q?: unknown[] };
type Ttq = unknown[] & {
  methods?: string[];
  setAndDefer?: (target: Record<string, unknown>, method: string) => void;
  load?: (id: string) => void;
  page?: () => void;
};
type Win = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Fbq;
  ttq?: Ttq;
  _linkedin_partner_id?: string;
  _linkedin_data_partner_ids?: string[];
  pintrk?: Pintrk;
};

function addScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadTrackers(loaded: boolean, setLoaded: (v: boolean) => void, t: TrackingSettings) {
  if (loaded) return;
  const w = window as Win;

  if (t.ga4Id) {
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(t.ga4Id)}`, "ga4-script");
    w.dataLayer = w.dataLayer || [];
    w.gtag = (...args: unknown[]) => { w.dataLayer!.push(args); };
    w.gtag("js", new Date());
    w.gtag("config", t.ga4Id, { anonymize_ip: true });
  }

  if (t.gtmId) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(t.gtmId)}`, "gtm-script");
  }

  if (t.fbPixelId) {
    const fbq: Fbq = w.fbq || function (...args: unknown[]) {
      (w.fbq as Fbq).queue = (w.fbq as Fbq).queue || [];
      (w.fbq as Fbq).queue!.push(args);
    };
    w.fbq = fbq;
    addScript("https://connect.facebook.net/en_US/fbevents.js", "fb-pixel-script");
    fbq("init", t.fbPixelId);
    fbq("track", "PageView");
  }

  if (t.tiktokPixelId) {
    (w as unknown as { TiktokAnalyticsObject?: string }).TiktokAnalyticsObject = "ttq";
    const ttq: Ttq = w.ttq || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "hold", "consent", "gConsent"];
    ttq.setAndDefer = function (target: Record<string, unknown>, method: string) {
      target[method] = function (...args: unknown[]) { (target as unknown as unknown[]).push([method, ...args]); };
    };
    for (const m of ttq.methods) ttq.setAndDefer!(ttq as unknown as Record<string, unknown>, m);
    w.ttq = ttq;
    addScript("https://analytics.tiktok.com/i18n/pixel/events.js", "tiktok-pixel-script");
    ttq.load?.(t.tiktokPixelId);
    ttq.page?.();
  }

  if (t.linkedinPartnerId) {
    w._linkedin_partner_id = t.linkedinPartnerId;
    w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
    w._linkedin_data_partner_ids.push(t.linkedinPartnerId);
    addScript("https://snap.licdn.com/li.lms-analytics/insight.min.js", "linkedin-insight-script");
  }

  if (t.pinterestTagId) {
    const pintrk: Pintrk = w.pintrk || function (...args: unknown[]) {
      (w.pintrk as Pintrk).q = (w.pintrk as Pintrk).q || [];
      (w.pintrk as Pintrk).q!.push(args);
    };
    w.pintrk = pintrk;
    addScript("https://s.pinimg.com/ct/core.js", "pinterest-tag-script");
    pintrk("load", t.pinterestTagId);
    pintrk("page");
  }

  setLoaded(true);
}

export function ConsentAnalytics({ locale, tracking }: { locale: Locale; tracking: TrackingSettings }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [loaded, setLoaded] = useState(false);
  const enabled = Object.values(tracking).some(Boolean);

  useEffect(() => {
    if (!enabled) return;
    const saved = window.localStorage.getItem(KEY) as Choice;
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate consent choice from localStorage once on mount
      setChoice(saved);
      if (saved === "accepted") loadTrackers(loaded, setLoaded, tracking);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  function decide(value: "accepted" | "denied") {
    window.localStorage.setItem(KEY, value);
    setChoice(value);
    if (value === "accepted") loadTrackers(loaded, setLoaded, tracking);
  }

  if (!enabled || choice !== null) return null;
  return (
    <aside
      role="dialog"
      aria-label={{ fr: "Préférences de confidentialité", en: "Privacy preferences", it: "Preferenze sulla privacy", es: "Preferencias de privacidad", ar: "إعدادات الخصوصية" }[locale]}
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-sand-dark bg-white p-4 shadow-lg"
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-2xl text-sm text-muted">
          {{ fr: "Nous utilisons des cookies de mesure d’audience et des pixels sociaux uniquement avec votre accord. Vos données ne sont pas utilisées à des fins publicitaires sans consentement.", en: "We use analytics cookies and social pixels only with your consent. Your data is not used for advertising without consent.", it: "Utilizziamo cookie di analisi e pixel sociali solo con il tuo consenso. I tuoi dati non vengono usati per la pubblicità senza consenso.", es: "Usamos cookies de análisis y píxeles sociales solo con tu consentimiento. Tus datos no se usan para publicidad sin consentimiento.", ar: "نستخدم ملفات تعريف الارتباط للتحليلات وبيكسلات التواصل الاجتماعي بموافقتك فقط. لا تُستخدم بياناتك لأغراض إعلانية دون موافقة." }[locale]}
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => decide("denied")} className="btn-secondary min-h-10 px-4 py-2 text-sm">
            {{ fr: "Refuser", en: "Decline", it: "Rifiuta", es: "Rechazar", ar: "رفض" }[locale]}
          </button>
          <button type="button" onClick={() => decide("accepted")} className="btn-primary min-h-10 px-4 py-2 text-sm">
            {{ fr: "Accepter", en: "Accept", it: "Accetta", es: "Aceptar", ar: "قبول" }[locale]}
          </button>
        </div>
      </div>
    </aside>
  );
}
