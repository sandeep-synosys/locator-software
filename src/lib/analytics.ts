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