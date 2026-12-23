"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";
import TurnstileField from "@/components/common/TurnstileField";
import { sendLandingLead, type LandingLeadState } from "@/app/actions/send-landing-lead";
import { trackAdLead } from "@/lib/analytics";
import { ATTRIBUTION_KEYS, captureAttribution, type Attribution } from "./attribution";
import { LANDING_PAGE_ID, WHATSAPP_HREF } from "./contact";

const FLEET_SIZES = ["1–10", "11–25", "26–50", "51–100", "101–250", "250+"];
const initialState: LandingLeadState = { success: false };

export default function LeadForm() {
  const [state, formAction, isPending] = useActionState(sendLandingLead, initialState);
  const [attribution, setAttribution] = useState<Attribution | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const onTokenChange = useCallback((token: string) => setTurnstileToken(token), []);
  const submitted = useRef({ email: "", phone: "" });
  const tracked = useRef<LandingLeadState | null>(null);
  // React resets a form after its action runs. After an error the form is
  // remounted with the visitor's entries as defaults (the select included,
  // which keeps its first default otherwise).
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
      email: submitted.current.email,
      phone: submitted.current.phone,
      utmSource: attribution?.utm_source,
      utmMedium: attribution?.utm_medium,
      utmCampaign: attribution?.utm_campaign,
    });
  }, [state, attribution]);

  const v = state.values;

  if (state.success) {
    return (
      <div className="form-done" role="status" aria-live="polite">
        <div className="tick" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </div>
        <span className="kicker">ENQUIRY RECEIVED</span>
        <h2>Thank you!</h2>
        <p>Our team will call you within one business day to arrange your free demo.</p>
        <a className="btn wa-btn js-whatsapp" href={WHATSAPP_HREF} target="_blank" rel="noopener">
          Chat on WhatsApp now
        </a>
      </div>
    );
  }

  return (
    <>
      <span className="kicker">FREE DEMO · NO OBLIGATION</span>
      <h2>See LOCATOR on Your Fleet</h2>
      <p className="sub">Share a few details. Our team will call you within one business day.</p>
      <form
        id="lead-form"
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
            <label htmlFor="name">Your name *</label>
            <input id="name" name="name" autoComplete="name" defaultValue={v?.name} required maxLength={150} placeholder="Full name" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone / WhatsApp *</label>
            <input
              id="phone"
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
            <label htmlFor="company">Company name</label>
            <input id="company" name="company" autoComplete="organization" defaultValue={v?.company} maxLength={250} placeholder="Business name" />
          </div>
          <div className="field">
            <label htmlFor="fleet_size">Number of vehicles</label>
            <select id="fleet_size" name="fleet_size" defaultValue={v?.fleet_size ?? ""}>
              <option value="">Select</option>
              {FLEET_SIZES.map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="email">Work email *</label>
            <input
              id="email"
              defaultValue={v?.email}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="name@company.com"
            />
          </div>
        </div>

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
          {isPending ? "Sending…" : "Get My Free Demo →"}
        </button>
        <p className="form-note">No obligation. We only use your details to reply to your enquiry.</p>
      </form>
    </>
  );
}
