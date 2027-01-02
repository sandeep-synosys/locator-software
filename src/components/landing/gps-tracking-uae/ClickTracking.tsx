"use client";

import { useEffect } from "react";

// Phone and WhatsApp taps anywhere on the page, for GTM (same event names as the
// reference landing page). One delegated listener instead of one per link.
export default function ClickTracking({ page }: { page: string }) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a.js-call, a.js-whatsapp, a.js-quote-cta");
      if (!link) return;
      const name = link.classList.contains("js-call")
        ? "phone_click"
        : link.classList.contains("js-whatsapp")
          ? "whatsapp_click"
          : "quote_cta_click";
      const w = window as unknown as {
        dataLayer?: unknown[];
        gtag_report_call?: () => void;
        gtag_report_whatsapp?: () => void;
      };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: name, landing_page_id: page });

      // Google Ads conversions (defined in the landing layout, live site only)
      if (name === "phone_click") w.gtag_report_call?.();
      if (name === "whatsapp_click") w.gtag_report_whatsapp?.();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [page]);
  return null;
}