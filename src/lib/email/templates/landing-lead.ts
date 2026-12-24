import { baseLayout } from "./base-layout";

// Email for leads from the paid-ads landing pages. The lead's details come first,
// then where the lead came from (UTM tags, ad click IDs, page and referrer).

export type LandingLeadData = {
  page: string; // landing page id, e.g. "gps-tracking-uae"
  request: string; // which form was sent: "Free quote" or "Free demo"
  sourceLabel: string; // e.g. "google / cpc"
  name: string;
  phone: string;
  email: string;
  company?: string;
  vehicles?: string;
  message?: string;
  attribution: Record<string, string>;
};

// baseLayout writes values straight into the HTML, so everything typed by the
// visitor or taken from the URL is escaped here first.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const ATTRIBUTION_LABELS: [string, string][] = [
  ["utm_source", "UTM Source"],
  ["utm_medium", "UTM Medium"],
  ["utm_campaign", "UTM Campaign"],
  ["utm_term", "UTM Term (keyword)"],
  ["utm_content", "UTM Content"],
  ["gclid", "Google Click ID (gclid)"],
  ["gbraid", "Google gbraid"],
  ["wbraid", "Google wbraid"],
  ["fbclid", "Meta Click ID (fbclid)"],
  ["landing_page", "Landing URL"],
  ["referrer", "Referrer"],
];

export function landingLeadTemplate(data: LandingLeadData) {
  const row = (label: string, value: string | undefined) => ({
    label,
    value: value ? escapeHtml(value) : "—",
  });

  return baseLayout({
    heading: "New Ad Campaign Lead",
    subheading: escapeHtml(`From locator.ae/${data.page} · ${data.sourceLabel}`),
    rows: [
      row("Request", data.request),
      row("Name", data.name),
      row("Phone / WhatsApp", data.phone),
      row("Email", data.email),
      row("Company", data.company),
      row("Number of Vehicles", data.vehicles),
      ...(data.message ? [row("Message", data.message)] : []),
      row("Landing Page", `/${data.page}`),
      ...ATTRIBUTION_LABELS.filter(([key]) => data.attribution[key]).map(([key, label]) =>
        row(label, data.attribution[key])
      ),
    ],
  });
}
