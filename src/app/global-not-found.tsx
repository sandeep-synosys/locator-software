import type { Metadata } from "next";
import localFont from "next/font/local";
import NotFound from "./(site)/not-found";
import "./(site)/globals.css";

// 404 page for URLs that match no route at all. The app has two root layouts,
// (site) and (landing), so there is no single layout around unknown URLs; this
// page (enabled by experimental.globalNotFound in next.config.ts) brings its own
// <html> and shows the same 404 as the rest of the site.

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-700.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Page Not Found | LOCATOR",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <NotFound />
      </body>
    </html>
  );
}
