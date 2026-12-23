"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import LeadForm, { type LeadType } from "./LeadForm";

const TABS: { type: LeadType; label: string }[] = [
  { type: "quote", label: "Get a Free Quote" },
  { type: "demo", label: "Get a Free Demo" },
];

const typeFromHash = (hash: string | null): LeadType | null =>
  hash === "#quote-form" ? "quote" : hash === "#demo-form" ? "demo" : null;

// Quote / demo switch in the hero card. Any link on the page to #quote-form or
// #demo-form (the interactive demo's markup included) scrolls here and opens
// that form; so does arriving with the hash in the URL.
export default function LeadFormTabs() {
  const [active, setActive] = useState<LeadType>("quote");
  const tabs = useRef<Partial<Record<LeadType, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const openFromUrl = () => {
      const type = typeFromHash(window.location.hash);
      if (type) setActive(type);
    };
    // Clicks are handled as well as hashchange: a second click on the same link
    // does not change the hash.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href^='#']");
      const type = typeFromHash(link?.getAttribute("href") ?? null);
      if (type) setActive(type);
    };
    openFromUrl();
    window.addEventListener("hashchange", openFromUrl);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", openFromUrl);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: LeadType = active === "quote" ? "demo" : "quote";
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <div className="form-tabs" role="tablist" aria-label="Choose a form" onKeyDown={onKeyDown}>
        {TABS.map(({ type, label }) => (
          <button
            key={type}
            ref={(el) => {
              tabs.current[type] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${type}`}
            aria-controls={`panel-${type}`}
            aria-selected={active === type}
            tabIndex={active === type ? 0 : -1}
            onClick={() => setActive(type)}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Both stay mounted, so switching never loses what was typed. */}
      {TABS.map(({ type }) => (
        <div key={type} role="tabpanel" id={`panel-${type}`} aria-labelledby={`tab-${type}`} hidden={active !== type}>
          <LeadForm type={type} />
        </div>
      ))}
    </>
  );
}
