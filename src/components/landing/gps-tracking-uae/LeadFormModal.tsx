"use client";

import { useEffect, useRef, useState } from "react";
import LeadFormTabs from "./LeadFormTabs";
import type { LeadType } from "./LeadForm";

// Buttons further down the page (the product sections, the live demo, the final
// call to action) open the quote / demo form in a pop-up, so visitors keep their
// place on the page. Links in the header and hero still scroll to the hero form,
// which is right there.
export default function LeadFormModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  // The form is only mounted on first open, and stays mounted after, so a
  // visitor who closes the pop-up finds their entries when they reopen it.
  const [mounted, setMounted] = useState(false);
  const [select, setSelect] = useState<{ type: LeadType; at: number } | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      // Leave ctrl/cmd/shift-click and middle-click to the browser.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href='#quote-form'], a[href='#demo-form']");
      if (!link || link.closest(".topbar, .hero, dialog")) return;
      event.preventDefault();
      setSelect({ type: link.getAttribute("href") === "#demo-form" ? "demo" : "quote", at: Date.now() });
      setMounted(true);
      const d = dialog.current;
      if (d && !d.open) {
        d.showModal();
        document.documentElement.classList.add("lp-modal-open");
      }
    };
    // Capture phase: runs before the hero form's own link handler, which then
    // sees the click was handled. GTM click tracking still runs.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <dialog
      ref={dialog}
      className="lead-modal"
      aria-label="Request a free quote or demo"
      onClose={() => document.documentElement.classList.remove("lp-modal-open")}
      // A click on the dimmed backdrop lands on the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="form-card">
        <button type="button" className="lead-modal-x" aria-label="Close" onClick={() => dialog.current?.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {mounted && <LeadFormTabs scope="m-" select={select} followLinks={false} />}
      </div>
    </dialog>
  );
}
