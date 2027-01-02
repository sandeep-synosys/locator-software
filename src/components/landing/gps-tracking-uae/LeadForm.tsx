"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import TurnstileField from "@/components/common/TurnstileField";
import { sendLandingLead, type LandingLeadState } from "@/app/actions/send-landing-lead";
import { trackAdLead } from "@/lib/analytics";
import { ATTRIBUTION_KEYS, captureAttribution, type Attribution } from "./attribution";
import { LANDING_PAGE_ID, WHATSAPP_HREF } from "./contact";

const initialState: LandingLeadState = { success: false };

export type LeadType = "quote" | "demo";

// idPrefix keeps field ids unique, as both forms are on the page at once.
// The pop-up's copies add a `scope` prefix on top, for the same reason.
const COPY = {
  quote: {
    formId: "quote-lead-form",
    idPrefix: "quote-",
    kicker: "FREE QUOTE · NO OBLIGATION",
    title: "Get a Free GPS Tracking Quote",
    sub: "Tell us about your fleet. We'll send your price within one business day.",
    submit: "Get My Free Quote →",
    done: "Our team will send your price within one business day.",
  },
  demo: {
    formId: "lead-form",
    idPrefix: "",
    kicker: "FREE DEMO · NO OBLIGATION",
    title: "See LOCATOR on Your Fleet",
    sub: "Share a few details. Our team will call you within one business day.",
    submit: "Get My Free Demo →",
    done: "Our team will call you within one business day to arrange your free demo.",
  },
} as const;

export default function LeadForm({ type, scope = "" }: { type: LeadType; scope?: string }) {
  const copy = COPY[type];
  const isQuote = type === "quote";
  const id = (field: string) => scope + copy.idPrefix + field;
  const [state, formAction, isPending] = useActionState(sendLandingLead, initialState);
  const [attribution, setAttribution] = useState<Attribution | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const onTokenChange = useCallback((token: string) => setTurnstileToken(token), []);
  const submitted = useRef({ email: "", phone: "" });
  const tracked = useRef<LandingLeadState | null>(null);
  // React resets a form after its action runs. After an error the form is
  // remounted with the visitor's entries as defaults.
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (state.error) setAttempt((n) => n + 1);
  }, [state]);

  useEffect(() => {
    setAttribution(captureAttribution());
  }, []);

  // One conversion per successful send.
  useEffect(() => {
    if (!state.success || tracked.current === state) return;
    tracked.current = state;
    trackAdLead({
      landingPage: LANDING_PAGE_ID,
      leadType: type,
      email: submitted.current.email,
      phone: submitted.current.phone,
      utmSource: attribution?.utm_source,
      utmMedium: attribution?.utm_medium,
      utmCampaign: attribution?.utm_campaign,
    });
    // Google Ads form conversion (defined in the landing layout, live site only)
    (window as unknown as { gtag_report_form?: () => void }).gtag_report_form?.();
  }, [state, attribution, type]);

  const v = state.values;

  if (state.success) {
    return (
      <div className="form-done" role="status" aria-live="polite">
        <div className="tick" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <span className="kicker">ENQUIRY RECEIVED</span>
        <h2>Thank you!</h2>
        <p>{copy.done}</p>
        <a className="btn wa-btn js-whatsapp" href={WHATSAPP_HREF} target="_blank" rel="noopener">
          Chat on WhatsApp now
        </a>
      </div>
    );
  }

  return (
    <>
      <span className="kicker">{copy.kicker}</span>
      <h2>{copy.title}</h2>
      <p className="sub">{copy.sub}</p>
      <form
        id={scope + copy.formId}
        key={attempt}
        action={formAction}
        onSubmit={(e) => {
          const data = new FormData(e.currentTarget);
          submitted.current = {
            email: String(data.get("email") ?? ""),
            phone: String(data.get("phone") ?? ""),
          };
        }}
      >
        <div className="form-grid">
          <div className="field">
            <label htmlFor={id("name")}>Your name *</label>
            <input id={id("name")} name="name" autoComplete="name" defaultValue={v?.name} required maxLength={150} placeholder="Full name" />
          </div>
          <div className="field">
            <label htmlFor={id("phone")}>Phone / WhatsApp *</label>
            <input
              id={id("phone")}
              defaultValue={v?.phone}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              inputMode="tel"
              minLength={7}
              maxLength={40}
              pattern="[+0-9 ().\-]{7,40}"
              title="Digits, spaces and + ( ) - only"
              placeholder="+971 5X XXX XXXX"
            />
          </div>
          <div className="field">
            <label htmlFor={id("company")}>Company name</label>
            <input id={id("company")} name="company" autoComplete="organization" defaultValue={v?.company} maxLength={250} placeholder="Business name" />
          </div>
          <div className="field">
            <label htmlFor={id("fleet_size")}>Number of vehicles</label>
            <input
              id={id("fleet_size")}
              name="fleet_size"
              type="number"
              inputMode="numeric"
              min={1}
              max={100000}
              step={1}
              defaultValue={v?.fleet_size}
              placeholder="e.g. 25"
            />
          </div>
          <div className="field full">
            <label htmlFor={id("email")}>{isQuote ? "Work email" : "Work email *"}</label>
            <input
              id={id("email")}
              defaultValue={v?.email}
              name="email"
              type="email"
              autoComplete="email"
              required={!isQuote}
              maxLength={254}
              placeholder="name@company.com"
            />
          </div>
          {isQuote && (
            <div className="field full">
              <label htmlFor={id("message")}>Message (optional)</label>
              <textarea
                id={id("message")}
                name="message"
                rows={3}
                defaultValue={v?.message}
                maxLength={2000}
                placeholder="Your message here.."
              />
            </div>
          )}
        </div>

        <input type="hidden" name="lead_type" value={type} />
        <input type="hidden" name="landing_page_id" value={LANDING_PAGE_ID} />
        {ATTRIBUTION_KEYS.map((key) => (
          <input key={key} type="hidden" name={key} value={attribution?.[key] ?? ""} />
        ))}
        <input type="hidden" name="landing_page" value={attribution?.landing_page ?? ""} />
        <input type="hidden" name="referrer" value={attribution?.referrer ?? ""} />

        <TurnstileField action="ad_landing" onTokenChange={onTokenChange} resetKey={state} deferred />

        {state.error && (
          <p className="form-error" role="alert">
            {state.error}
          </p>
        )}
        <button className="btn form-submit" type="submit" disabled={isPending || !turnstileToken}>
          {isPending ? "Sending…" : copy.submit}
        </button>
        <p className="form-note">No obligation. We only use your details to reply to your enquiry.</p>
      </form>
    </>
  );
}
