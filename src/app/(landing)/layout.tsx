import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GoogleTagManager } from "@next/third-parties/google";
import { siteConfig } from "@/config/site";
import StyledJsxRegistry from "../StyledJsxRegistry";
import Script from "next/script";

// Root layout for the paid-ads landing pages (/gps-tracking-uae and later
// campaign pages). It is a separate root layout on purpose: none of the main
// site's globals.css, navbar, ContactDock or chat widget load here, so the pages
// stay light and keep visitors on the enquiry form. Each page brings its own CSS.
//
// Moving between this layout and the main site is a full page load (Next.js
// does that between root layouts), which is fine for links out of an ad page.

// Same switch as the main site: GTM only on the live site (SITE_ENV=production).
const isProd = process.env.SITE_ENV === "production";
// Same container as the main site (src/app/(site)/layout.tsx); keep the two in step.
const GTM_ID = "GTM-W99N62T";

// Same self-hosted Poppins files as the main site (src/app/fonts).
const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../fonts/Poppins-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/Poppins-700.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  // Ad landing pages stay out of search results on every environment. Not
  // blocked in robots.txt: Google needs to crawl them to see this tag, and
  // AdsBot must reach them to review the ads.
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1360ee",
};

export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      {isProd && <GoogleTagManager gtmId={GTM_ID} />}
      <body>
        {isProd && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {isProd && (
          <>
            <Script
              src="https://www.googletagmanager.com/gtag/js?id=AW-778455947"
              strategy="afterInteractive"
            />
            <Script id="google-ads-conversion" strategy="afterInteractive">
              {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-778455947');

    function sendConversion(label) {
      gtag('event', 'conversion', {
        'send_to': 'AW-778455947/' + label,
        'value': 1.0,
        'currency': 'AED'
      });
    }
    function gtag_report_call() { sendConversion('mh70CIiwg9cdEIuXmfMC'); }
    function gtag_report_call() { sendConversion('Ah5KCKWf_9YdEIuXmfMC'); }
    function gtag_report_form() { sendConversion('XIT3COuUgNcdEIuXmfMC'); }
  `}
            </Script>
          </>
        )}
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
      </body>
    </html>
  );
}
