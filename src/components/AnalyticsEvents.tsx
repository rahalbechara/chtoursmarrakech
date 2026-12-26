"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

export function AnalyticsEvents() {
  useEffect(() => {
    function localeParam() {
      return document.documentElement.lang || "fr";
    }
    function onClick(e: MouseEvent) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const a = target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.includes("wa.me") || href.startsWith("https://wa.me")) {
        trackEvent("whatsapp_click", { locale: localeParam() });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { locale: localeParam() });
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
