"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import LeadForm, { type LeadType } from "./LeadForm";

const TABS: { type: LeadType; label: string }[] = [
  { type: "quote", label: "Get a Free Quote" },
  { type: "demo", label: "Get a Free Demo" },
];

const typeFromHash = (hash: string | null): LeadType | null =>
  hash === "#quote-form" ? "quote" : hash === "#demo-form" ? "demo" : null;

type Props = {
  /** Prefix for element ids, so a second copy (the pop-up) doesn't clash. */
  scope?: string;
  /** Opens a tab on request: `at` changes on every request. */
  select?: { type: LeadType; at: number } | null;
  /** The hero copy follows #quote-form / #demo-form links; the pop-up's doesn't. */
  followLinks?: boolean;
};

// Quote / demo switch. In the hero card, links to #quote-form or #demo-form
// near the top of the page (header, hero) scroll here and open that form, as
// does arriving with the hash in the URL. Links further down open the pop-up
// instead (LeadFormModal), which handles the click first.
export default function LeadFormTabs({ scope = "", select = null, followLinks = true }: Props) {
  const [active, setActive] = useState<LeadType>(select?.type ?? "quote");
  const tabs = useRef<Partial<Record<LeadType, HTMLButtonElement | null>>>({});

  useEffect(() => {
    if (select) setActive(select.type);
  }, [select]);

  useEffect(() => {
    if (!followLinks) return;
    const openFromUrl = () => {
      const type = typeFromHash(window.location.hash);
      if (type) setActive(type);
    };
    // Clicks are handled as well as hashchange: a second click on the same link
    // does not change the hash.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return; // opened in the pop-up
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
  }, [followLinks]);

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
            id={`${scope}tab-${type}`}
            aria-controls={`${scope}panel-${type}`}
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
        <div key={type} role="tabpanel" id={`${scope}panel-${type}`} aria-labelledby={`${scope}tab-${type}`} hidden={active !== type}>
          <LeadForm type={type} scope={scope} />
        </div>
      ))}
    </>
  );
}
