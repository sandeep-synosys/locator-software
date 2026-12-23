// Ad attribution for the landing pages: the UTM tags and ad click IDs the visitor
// arrived with. Saved in sessionStorage so a reload, or scrolling away and back,
// does not lose them before the form is sent.

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Record<AttributionKey | "landing_page" | "referrer", string>;

const PREFIX = "locator_";

function read(key: string): string {
  try {
    return sessionStorage.getItem(PREFIX + key) ?? "";
  } catch {
    return "";
  }
}

function write(key: string, value: string) {
  try {
    sessionStorage.setItem(PREFIX + key, value);
  } catch {
    // Storage can be blocked (private modes, strict settings): the values from
    // the current URL are still used for this page view.
  }
}

/** Reads the current URL, keeps what it carries, and returns the full set. */
export function captureAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const result = {} as Attribution;
  for (const key of ATTRIBUTION_KEYS) {
    const fromUrl = params.get(key)?.trim() ?? "";
    if (fromUrl) write(key, fromUrl);
    result[key] = fromUrl || read(key);
  }
  // First page of the visit and where the visitor came from. Kept from the first
  // view so a reload does not replace them with this same page.
  if (!read("landing_page")) write("landing_page", window.location.href);
  if (!read("referrer") && document.referrer) write("referrer", document.referrer);
  result.landing_page = read("landing_page") || window.location.href;
  result.referrer = read("referrer") || document.referrer;
  return result;
}
