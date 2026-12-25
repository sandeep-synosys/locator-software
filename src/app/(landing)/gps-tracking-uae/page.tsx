import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import LeadFormTabs from "@/components/landing/gps-tracking-uae/LeadFormTabs";
import LeadFormModal from "@/components/landing/gps-tracking-uae/LeadFormModal";
import FleetVisual from "@/components/landing/gps-tracking-uae/FleetVisual";
import LiveDemoLoader from "@/components/landing/gps-tracking-uae/LiveDemoLoader";
import ClickTracking from "@/components/landing/gps-tracking-uae/ClickTracking";
import { LIVE_DEMO_MARKUP } from "@/components/landing/gps-tracking-uae/live-demo-markup";
import {
  EMAIL,
  LANDING_PAGE_ID,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/components/landing/gps-tracking-uae/contact";
import "@/components/landing/gps-tracking-uae/gps-tracking-uae.css";

// The locator.ae testimonial carousel, unchanged. Its client code is a separate
// chunk; the HTML is still rendered on the server.
const TestimonialCarousel = dynamic(() => import("@/components/TestimonialCarousel/TestimonialCarousel"));

const TITLE = "GPS Tracking & Fleet Management in UAE | LOCATOR";
const DESCRIPTION =
  "GPS tracking and fleet management for UAE businesses. Live tracking, idle and after-hours alerts, route history and service reminders. Setup within 24 hours. Book a free demo.";

// Paid-ads landing page (Google Ads, Meta Ads). noindex comes from the landing
// layout; the page is also left out of sitemap.ts on purpose.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/gps-tracking-uae" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/gps-tracking-uae", type: "website" },
};

const CLIENTS: { file: string; name: string; width: number }[] = [
  { file: "client-04", name: "NMDC Group", width: 141 },
  { file: "client-38", name: "Samsung", width: 61 },
  { file: "client-21", name: "Hitachi", width: 61 },
  { file: "client-39", name: "Sobha Constructions", width: 61 },
  { file: "client-06", name: "dubizzle", width: 61 },
  { file: "client-49", name: "SMSA Express", width: 61 },
  { file: "client-08", name: "Lamborghini Ultimate Motors", width: 61 },
  { file: "client-10", name: "Al Ghazal Transport", width: 61 },
  { file: "client-37", name: "Sun & Sand Sports", width: 135 },
  { file: "client-47", name: "Mumzworld", width: 61 },
  { file: "client-45", name: "Farm Fresh", width: 61 },
  { file: "client-42", name: "Jindal Steel & Power", width: 61 },
];

const ARROW = " →";

export default function GpsTrackingUaePage() {
  return (
    <>
      <ClickTracking page={LANDING_PAGE_ID} />
      <LeadFormModal />

      <header className="topbar">
        <div className="wrap">
          <Link href="/" prefetch={false} aria-label="LOCATOR home">
            <Image className="logo" src="/brand/logo-white-worldmark.png" alt="LOCATOR" width={123} height={36} priority />
          </Link>
          <div className="top-right">
            {/* The flag only shows on mobile, where the number sits under the button. */}
            <a className="tp js-call" href={PHONE_HREF}>
              <Image className="tp-flag" src="/flags/uae.svg" alt="" width={16} height={16} />
              {PHONE_DISPLAY}
            </a>
            <a className="btn btn-white pill" href="#demo-form">Book a Free Demo</a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">GPS Tracking &amp; Fleet Management · UAE</span>
              <h1>
                All your <strong>Vehicles, Assets &amp; Staff</strong> on One Software
              </h1>
              <p className="lead">
                See every vehicle live, cut idle fuel waste and get alerts for after-hours movement. Live across all 7
                emirates and installed at your site within 24 hours.
              </p>
              <div className="hero-actions">
                <a className="btn btn-white" href="#quote-form">Get a Free Quote</a>
                <a className="btn btn-ghost js-quote-cta" href="#demo-form">Get a Free Demo{ARROW}</a>
              </div>
              <ul className="hero-points">
                <li>Live real-time tracking</li>
                <li>Setup within 24 hours</li>
                <li>We install at your site</li>
              </ul>
            </div>

            <div className="form-card" id="demo-form">
              {/* Second scroll target, so #quote-form links land on this card too. */}
              <span id="quote-form" aria-hidden="true" />
              <LeadFormTabs />
            </div>
          </div>

          {/* Dubai skyline on the road, as in the locator.ae home hero, with the reference's four vehicles (no animation). */}
          <div className="scene" aria-hidden="true">
            <Image
              className="skyline"
              src="/home/hero/building.png"
              alt=""
              width={3055}
              height={1443}
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 72vw, min(1100px, 52vw)"
              priority
            />
          </div>
          <div className="road-band" aria-hidden="true">
            <Image className="road" src="/home/road/road.png" alt="" fill sizes="100vw" />
            <div className="veh v1"><i className="gpin" /><Image src="/home/road/car.png" alt="" width={140} height={79} sizes="70px" /></div>
            <div className="veh v2"><i className="gpin" /><Image src="/home/road/track.png" alt="" width={220} height={124} sizes="110px" /></div>
            <div className="veh v3"><i className="gpin" /><Image src="/home/road/van.png" alt="" width={144} height={81} sizes="72px" /></div>
            <div className="veh v4"><i className="gpin" /><Image src="/home/road/bus.png" alt="" width={208} height={117} sizes="104px" /></div>
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z" fill="#f4f9ff" />
            </svg>
          </div>
        </section>

        {/* 2. CLIENTS + CERTIFICATIONS */}
        <section className="clients">
          <div className="wrap">
            <p>The companies you use, use LOCATOR</p>
            <div className="marquee">
              <div className="track">
                {/* Two copies so the marquee loops without a gap; the second is hidden from screen readers. */}
                {[false, true].map((copy) =>
                  CLIENTS.map((c) => (
                    <Image
                      key={`${c.file}-${copy}`}
                      src={`/clients/${c.file}.png`}
                      alt={copy ? "" : c.name}
                      aria-hidden={copy || undefined}
                      width={c.width}
                      height={64}
                      sizes={`${c.width}px`}
                    />
                  ))
                )}
              </div>
            </div>
            <div className="certs">
              <span><b>SHAHIN</b><i>Dubai cargo trucks</i></span>
              <span><b>ASATEEL OBU</b><i>Abu Dhabi</i></span>
              <span><b>SecurePath</b><i>Rent a car</i></span>
              <span><b>SIRA</b><i>SecurePath Premium</i></span>
            </div>
          </div>
        </section>

        {/* 3. PROBLEMS */}
        <section className="section">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">Sound familiar?</span>
              <h2>Running a fleet without tracking <span className="b">costs you money</span></h2>
              <p>Most fleet owners lose time and fuel on problems they can&apos;t see.</p>
            </div>
            <div className="grid3">
              <article className="card">
                <div className="ico"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></div>
                <h3>&quot;Where is the vehicle now?&quot;</h3>
                <p>Stop calling drivers all day. See every vehicle live on the map.</p>
              </article>
              <article className="card">
                <div className="ico"><svg viewBox="0 0 24 24"><path d="M3 22V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v17M3 22h11M6 8h5M14 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" /></svg></div>
                <h3>Fuel wasted on idling</h3>
                <p>Engines left running burn fuel for nothing. Get instant idle alerts.</p>
              </article>
              <article className="card">
                <div className="ico"><svg viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg></div>
                <h3>Vehicles used after hours</h3>
                <p>Know straight away when a vehicle moves outside working hours.</p>
              </article>
            </div>
          </div>
        </section>

        {/* 3b. INTERACTIVE LIVE DEMO */}
        <section className="section soft" id="live-demo">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">Try it yourself</span>
              <h2>Experience <span className="b">LOCATOR live</span></h2>
              <p>Click any vehicle to see its speed, driver, fuel and location. This is how your fleet will look.</p>
            </div>
            <div dangerouslySetInnerHTML={{ __html: LIVE_DEMO_MARKUP }} />
            <div className="lv-foot">
              <p><b>Like what you see?</b> Get this for your own fleet, installed within 24 hours.</p>
              <a className="btn js-demo-cta js-quote-cta" href="#quote-form">See This With My Fleet{ARROW}</a>
            </div>
            <p className="lv-disc">
              Interactive demo with sample vehicles and data. The real LOCATOR platform includes many more reports and features.
            </p>
          </div>
          <LiveDemoLoader />
        </section>

        {/* 4. PRODUCT SHOWCASE */}
        <section className="section">
          <div className="wrap show">
            <div>
              <span className="eyebrow label">Fleet Telematics</span>
              <h2 className="h2">Improve fleet operations with <span className="b">GPS tracking &amp; telematics</span></h2>
              <p className="p">Real-time GPS tracking to manage drivers, routes and road operations with ease, on web and mobile.</p>
              <div className="feat-grid">
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></div><div><h4>Live GPS Tracking</h4><p>Track vehicles live and monitor drivers.</p></div></div>
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2M9 2h6" /></svg></div><div><h4>Instant Idle Alerts</h4><p>Detect long idling and reduce fuel waste.</p></div></div>
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg></div><div><h4>Fleet Dashboard</h4><p>Trip insights and vehicle status in one view.</p></div></div>
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg></div><div><h4>After-Hours Alerts</h4><p>Unauthorized movement alerts, 24/7.</p></div></div>
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M14 7h7v7" /></svg></div><div><h4>Daily Route History</h4><p>Trip logs, stops and route timelines.</p></div></div>
                <div className="feat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z" /></svg></div><div><h4>Service Reminders</h4><p>Oil, tyres and service schedules.</p></div></div>
              </div>
              <a className="btn js-quote-cta" href="#quote-form">See LOCATOR in Action{ARROW}</a>
            </div>
            <FleetVisual />
          </div>
        </section>

        {/* 5. VIDEO TELEMATICS */}
        <section className="section soft">
          <div className="wrap video">
            <div className="video-img">
              <Image
                src="/showcase/video-telematics-dashboard.webp"
                alt="LOCATOR video telematics dashboard with live road and cabin cameras"
                width={1200}
                height={739}
                sizes="(max-width: 980px) 100vw, 600px"
              />
            </div>
            <div>
              <span className="eyebrow label">Video Telematics</span>
              <h2 className="h2">See the road. <span className="b">Protect your drivers.</span></h2>
              <p className="p">Add live HD cameras to trucks, taxis, buses and commercial fleets.</p>
              <ul className="ticks">
                <li>Live HD road and driver video, on demand</li>
                <li>AI alerts for drowsiness, phone use and distraction</li>
                <li>Video proof for accidents, insurance claims and disputes</li>
              </ul>
              <a className="btn js-quote-cta" href="#quote-form">Ask About Video Telematics{ARROW}</a>
            </div>
          </div>
        </section>

        {/* 6. HOW IT WORKS */}
        <section className="section" id="how-it-works">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">How it works</span>
              <h2>Tracking live in <span className="b">24 hours</span></h2>
              <p>We do the work. You don&apos;t need to bring vehicles to us.</p>
            </div>
            <div className="grid4">
              <article className="card step"><div className="num">1</div><h3>Tell us about your fleet</h3><p>Fill the form or WhatsApp us with your vehicle count.</p></article>
              <article className="card step"><div className="num">2</div><h3>Free live demo</h3><p>See exactly how LOCATOR works for your business.</p></article>
              <article className="card step"><div className="num">3</div><h3>We install at your site</h3><p>30–60 minutes per vehicle. with certified installation and minimal downtime.</p></article>
              <article className="card step"><div className="num">4</div><h3>Track &amp; save</h3><p>Free on-site training for admins and drivers.</p></article>
            </div>
          </div>
        </section>

        {/* 7. NUMBERS */}
        <section className="section soft">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">LOCATOR in numbers</span>
              <h2>Trusted at scale across <span className="b">the UAE</span></h2>
            </div>
            <div className="numbers">
              <div className="stat"><div className="ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6" /><path d="M8.2 13 7 22l5-3 5 3-1.2-9" /></svg></div><b>15+</b><h3>Years of Industry Experience</h3><p>Delivering trusted fleet telematics and IoT solutions.</p></div>
              <div className="stat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1" /></svg></div><b>6,000+</b><h3>Businesses Empowered</h3><p>Helping organizations optimize fleet operations across the UAE.</p></div>
              <div className="stat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M1 6h13v10H1zM14 10h4l3 3v3h-7" /><circle cx="5.5" cy="18" r="2" /><circle cx="17.5" cy="18" r="2" /></svg></div><b>60,000+</b><h3>Connected Vehicles &amp; Assets</h3><p>Monitored through our intelligent GPS and IoT platform.</p></div>
              <div className="stat"><div className="ico"><svg viewBox="0 0 24 24"><path d="M3 3v18h18M7 15l4-4 3 3 5-6" /></svg></div><b>25M+</b><h3>Data Points Processed Daily</h3><p>Turning real-time operational data into actionable insights.</p></div>
            </div>
          </div>
        </section>

        {/* 7b. TESTIMONIALS: the locator.ae carousel with the real Google reviews */}
        <div className="lp-tc">
          <TestimonialCarousel />
        </div>

        {/* 8. FAQ */}
        <section className="section">
          <div className="wrap">
            <div className="head">
              <span className="eyebrow">FAQ</span>
              <h2>Questions? We&apos;ve got answers.</h2>
            </div>
            <div className="faq">
              <details><summary>How long does installation take?</summary><p>A standard installation takes 30–60 minutes per vehicle. Our certified team ensures a smooth, efficient installation process with minimal disruption to your operations.</p></details>
              <details><summary>Do I need to bring my vehicles to your office?</summary><p>No. We come to you, install the devices on your fleet and set up the platform on-location.</p></details>
              <details><summary>What can you track?</summary><p>Any motorized vehicle or asset: cars, vans, trucks, buses, motorcycles, forklifts, generators, bulldozers, cranes, boats, yachts and heavy machinery.</p></details>
              <details><summary>Is there a long-term contract?</summary><p>No long-term lock-in. We offer flexible monthly plans and annual subscriptions, with no cancellation penalties.</p></details>
              <details><summary>Does it work across all emirates?</summary><p>Yes. Full coverage across Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah and Umm Al Quwain. Cross-border tracking is also available.</p></details>
              <details><summary>Is there a mobile app?</summary><p>Yes. Managers track the fleet on the go, and field staff can receive tasks, update status and complete vehicle inspections from the app.</p></details>
            </div>
          </div>
        </section>

        {/* 9. FINAL CTA */}
        <section className="section">
          <div className="wrap">
            <div className="cta">
              <Image className="skyline" src="/home/hero/building.png" alt="" aria-hidden="true" width={640} height={302} sizes="420px" />
              <div>
                <h2>Ready to take <strong>control of your fleet?</strong></h2>
                <p>Free demo. No contract. Most clients are tracking live within 24 hours.</p>
              </div>
              <div className="cta-actions">
                <a className="btn btn-white" href="#demo-form">Request Free Demo{ARROW}</a>
                <a className="btn btn-ghost js-call" href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="floating" aria-label="Contact LOCATOR">
        <a className="fl wa js-whatsapp" href={WHATSAPP_HREF} target="_blank" rel="noopener" aria-label="Chat with LOCATOR on WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.3z" /></svg>
          <span>WhatsApp</span>
        </a>
        <a className="fl call js-call" href={PHONE_HREF} aria-label="Call LOCATOR sales">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
          <span>Call Sales</span>
        </a>
      </div>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div>
            <Image className="logo" src="/brand/logo-white-worldmark.png" alt="LOCATOR" width={103} height={30} />
          </div>
          <div>
            City Tower 2, Sheikh Zayed Road, Dubai · <a className="js-call" href={PHONE_HREF}>{PHONE_DISPLAY}</a> ·{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div>
            © {new Date().getFullYear()} LOCATOR · <Link href="/privacy-policy" prefetch={false}>Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
