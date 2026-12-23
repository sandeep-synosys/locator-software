import { sendGTMEvent } from "@next/third-parties/google";

export type LeadFormType = "contact" | "quote" | "demo" | "career";

// details: optional extra fields for the dataLayer event, such as the job applied for.
export function trackLeadSubmission(formType: LeadFormType, details?: Record<string, string>) {
  if (typeof window === "undefined") return;

  sendGTMEvent({
    ...details,
    // Career applications get their own event so GTM can track them apart from sales leads.
    event: formType === "career" ? "locator_career_application" : "locator_lead_submitted",
    form_type: formType,
  });
}

// Leads from the paid-ads landing pages (e.g. /gps-tracking-uae). A separate event
// from locator_lead_submitted, so the ad campaigns count only these leads and the
// existing website lead tags stay as they are.
//
// user_data feeds Google Ads Enhanced Conversions and Meta advanced matching
// through GTM's User-Provided Data variable. It is only pushed with this event.
export function trackAdLead(details: {
  landingPage: string;
  leadType: "quote" | "demo";
  email: string;
  phone: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}) {
  if (typeof window === "undefined") return;
  sendGTMEvent({
    event: "locator_ad_lead",
    form_type: "ad_landing",
    landing_page_id: details.landingPage,
    lead_type: details.leadType,
    utm_source: details.utmSource || "",
    utm_medium: details.utmMedium || "",
    utm_campaign: details.utmCampaign || "",
    user_data: {
      email: details.email.trim().toLowerCase(),
      phone_number: toE164(details.phone),
    },
  });
}

// UAE numbers written locally (050..., 04...) become +971...; anything already
// international (+ or 00) keeps its own country code.
function toE164(phone: string) {
  const raw = phone.trim();
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (raw.startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("971")) return `+${digits}`;
  if (digits.startsWith("0")) return `+971${digits.slice(1)}`;
  if (digits.length === 9) return `+971${digits}`;
  return `+${digits}`;
}
