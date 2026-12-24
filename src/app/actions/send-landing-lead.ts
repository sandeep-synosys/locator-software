"use server";

import { verifyTurnstile } from "@/lib/turnstile";
import { sendMail } from "@/lib/email/send-mail";
import { landingLeadTemplate } from "@/lib/email/templates/landing-lead";

// Enquiries from the paid-ads landing pages (Google Ads, Meta Ads).
// Leads go to LANDING_LEAD_RECIPIENT_EMAIL, or to info@locator.ae when it is not
// set, so a missing variable never loses a lead.
const DEFAULT_RECIPIENT = "info@locator.ae";

// Landing pages that may send leads. Add a page id here with each new campaign page.
const LANDING_PAGES = ["gps-tracking-uae"];

// Attribution fields and the longest value kept for each.
const ATTRIBUTION_LIMITS: Record<string, number> = {
  utm_source: 200,
  utm_medium: 200,
  utm_campaign: 300,
  utm_term: 300,
  utm_content: 300,
  gclid: 500,
  gbraid: 500,
  wbraid: 500,
  fbclid: 500,
  landing_page: 2000,
  referrer: 2000,
};

export type LandingLeadState = {
  success: boolean;
  error?: string;
  // What the visitor typed, returned with an error so the form can show it again.
  values?: { name: string; phone: string; email: string; company: string; fleet_size: string; message: string };
};

const validEmail = (value: string) =>
  value.length <= 254 && /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/.test(value);

// Strips control characters (line breaks included) so no value can add lines to
// the email or its subject.
const clean = (value: FormDataEntryValue | null, max: number) =>
  typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "";

function sourceLabel(a: Record<string, string>) {
  if (a.utm_source) return [a.utm_source, a.utm_medium].filter(Boolean).join(" / ");
  if (a.gclid || a.gbraid || a.wbraid) return "Google Ads (auto-tagged)";
  if (a.fbclid) return "Meta (fbclid)";
  return "Direct / unknown";
}

export async function sendLandingLead(
  _prevState: LandingLeadState,
  formData: FormData
): Promise<LandingLeadState> {
  // Quote form: email is optional and there is a message. Demo form: email is required.
  const isQuote = formData.get("lead_type") === "quote";
  const page = clean(formData.get("landing_page_id"), 60);
  const name = clean(formData.get("name"), 151);
  const phone = clean(formData.get("phone"), 41);
  const email = clean(formData.get("email"), 255);
  const company = clean(formData.get("company"), 251);
  const vehicles = clean(formData.get("fleet_size"), 20);
  const message = isQuote ? clean(formData.get("message"), 2000) : "";

  const values = { name, phone, email, company, fleet_size: vehicles, message };
  const fail = (error: string): LandingLeadState => ({ success: false, error, values });

  if (!LANDING_PAGES.includes(page)) {
    return fail("Something went wrong. Please refresh the page and try again.");
  }
  if (!name || !phone || (!isQuote && !email)) {
    return fail(
      isQuote
        ? "Please enter your name and phone number."
        : "Please enter your name, phone number and work email."
    );
  }
  if (name.length > 150 || company.length > 250) {
    return fail("Some details are too long. Please shorten them and try again.");
  }
  const phoneDigits = phone.replace(/\D/g, "");
  if (phone.length > 40 || !/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return fail("Please enter a valid phone number.");
  }
  if (email && !validEmail(email)) {
    return fail("Please enter a valid email address.");
  }
  // Optional. A whole number of vehicles, as typed in the form's number field.
  if (vehicles && (!/^\d{1,6}$/.test(vehicles) || Number(vehicles) < 1 || Number(vehicles) > 100000)) {
    return fail("Please enter the number of vehicles as a whole number.");
  }

  const verification = await verifyTurnstile(formData, "ad_landing");
  if (!verification.success) return fail(verification.error);

  const attribution: Record<string, string> = {};
  for (const [key, max] of Object.entries(ATTRIBUTION_LIMITS)) {
    attribution[key] = clean(formData.get(key), max);
  }
  const source = sourceLabel(attribution);
  const campaign = attribution.utm_campaign;

  let recipient = process.env.LANDING_LEAD_RECIPIENT_EMAIL?.trim() || DEFAULT_RECIPIENT;
  if (!validEmail(recipient)) {
    console.error("LANDING_LEAD_RECIPIENT_EMAIL is invalid; sending the lead to info@locator.ae.");
    recipient = DEFAULT_RECIPIENT;
  }

  try {
    await sendMail({
      to: recipient,
      replyTo: email || undefined,
      fromName: "Ad Campaign Leads",
      subject: `${isQuote ? "Ad Quote Request" : "Ad Lead"} (${campaign ? `${source} / ${campaign}` : source}) — ${name}`,
      html: landingLeadTemplate({
        page,
        request: isQuote ? "Free quote" : "Free demo",
        sourceLabel: source,
        name,
        phone,
        email,
        company,
        vehicles,
        message,
        attribution,
      }),
    });
    return { success: true };
  } catch (err) {
    // Log only the failure itself: no visitor details.
    console.error("sendLandingLead failed:", err instanceof Error ? err.message : "unknown error");
    return fail("Sorry, your enquiry did not send. Please try again, or call or WhatsApp us.");
  }
}
