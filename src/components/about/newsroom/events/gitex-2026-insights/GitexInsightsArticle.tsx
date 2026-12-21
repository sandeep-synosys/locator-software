import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import GitexInsightsVideo from './GitexInsightsVideo'
import { EVENTS_BASE } from '../../newsroom-data'
import {
  INSIGHTS_AI,
  INSIGHTS_AUTHOR,
  INSIGHTS_CLOSING,
  INSIGHTS_CUSTOMERS,
  INSIGHTS_FAQS,
  INSIGHTS_IMAGES,
  INSIGHTS_INDUSTRIES,
  INSIGHTS_INTRO,
  INSIGHTS_META,
  INSIGHTS_PLATFORM,
  INSIGHTS_VIDEO,
  INSIGHTS_VISION,
  type InsightsImage,
  type Seg,
} from './insights-content'

const EASE = 'cubic-bezier(.22,.61,.36,1)'

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function InlineText({ segs }: { segs: Seg[] }) {
  return segs.map((segment, i) =>
    typeof segment === 'string' ? (
      segment
    ) : (
      <Link
        key={i}
        href={segment.href}
        className="gia-link"
        target={segment.newTab ? '_blank' : undefined}
        rel={segment.newTab ? 'noopener' : undefined}
      >
        {segment.text}
      </Link>
    ),
  )
}

function Para({ segs }: { segs: Seg[] }) {
  return <p className="gia-p"><InlineText segs={segs} /></p>
}

function Photo({ image, sizes, className }: { image: InsightsImage; sizes: string; className?: string }) {
  return (
    <figure className={`gia-figure${className ? ` ${className}` : ''}`}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} className="gia-img" />
    </figure>
  )
}

/* Text beside a photo; the photo side follows the brief. Stacks on phones with
   the photo first. */
function Split({ image, side, children }: { image: InsightsImage; side: 'left' | 'right'; children: ReactNode }) {
  return (
    <div className="gia-split" data-side={side}>
      <Photo image={image} sizes="(max-width: 900px) 100vw, 540px" className="gia-split-figure" />
      <div className="gia-split-body">{children}</div>
    </div>
  )
}

export default function GitexInsightsArticle() {
  const { stand, plaza, demo } = INSIGHTS_IMAGES

  return (
    <article className="gia">
      <style href="nr-gitex-insights" precedence="medium">{`
        .gia { background: #fff; }
        .gia-wrap { max-width: var(--w-1180); margin: 0 auto; padding: 0 28px; }

        .gia-crumbs-bar { border-bottom: 1px solid #eef1f7; }
        .gia-crumbs {
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
          max-width: var(--w-1180); margin: 0 auto; padding: 16px 28px;
          font-size: var(--f-13-5); color: #6e6e73;
        }
        .gia-crumbs a { color: #1d1d1f; font-weight: 600; text-decoration: none; transition: color .18s ease; }
        .gia-crumbs a:hover { color: #1360ee; }
        .gia-crumbs svg { color: #b8bcc4; flex-shrink: 0; }
        .gia-crumbs .cur {
          color: #8e8e93; min-width: 0; max-width: min(46ch, 100%);
          overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        }

        .gia-head { padding: clamp(28px,3.6vw,48px) 0 clamp(20px,2.4vw,30px); }
        .gia-kicker {
          display: block; margin-bottom: 14px;
          font-size: var(--f-13); font-weight: 800; letter-spacing: .08em;
          color: #1360ee; text-transform: uppercase;
        }
        .gia-kicker::before {
          content: ''; display: block; width: 34px; height: 3px;
          background: #1360ee; border-radius: 2px; margin-bottom: 12px;
        }
        .gia-h1 {
          margin: 0 0 20px;
          font-size: clamp(26px, 3.1vw, 46px); font-weight: 800; line-height: 1.15;
          letter-spacing: -.026em; color: #0b1220;
        }

        .gia-byline { display: flex; flex-direction: column; gap: 4px; }
        .gia-author { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
        .gia-author-name { font-size: var(--f-16); font-weight: 750; color: #0b1220; }
        .gia-linkedin {
          display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
          font-size: var(--f-13-5); font-weight: 650; color: #0a66c2;
          padding-left: 12px; border-left: 1px solid #dfe5ef;
        }
        .gia-linkedin:hover { text-decoration: underline; }
        .gia-linkedin:focus-visible { outline: 2px solid #1360ee; outline-offset: 3px; border-radius: 4px; }
        .gia-role { font-size: var(--f-13-5); color: #5b6474; }
        .gia-dates { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; font-size: var(--f-13); color: #7a8394; }
        .gia-dates i { width: 3px; height: 3px; border-radius: 50%; background: #c6cddb; }
        @media (max-width: 480px) {
          .gia-dates { flex-direction: column; align-items: flex-start; gap: 2px; }
          .gia-dates i { display: none; }
        }

        .gia-cover {
          margin: 0 0 clamp(28px,3.4vw,44px); border-radius: 20px; overflow: hidden;
          border: 1px solid #e7ecf6; background: #f4f7fd; aspect-ratio: 3 / 2;
        }
        .gia-cover img { display: block; width: 100%; height: 100%; object-fit: cover; }

        .gia-body { padding-bottom: clamp(48px,6vw,80px); }
        .gia-p { margin: 0 0 20px; font-size: var(--f-17); line-height: 1.8; color: #4b5464; }
        .gia-h2 {
          margin: clamp(40px,4.2vw,60px) 0 16px;
          font-size: clamp(21px,2.2vw,31px); font-weight: 790; line-height: 1.25;
          letter-spacing: -.022em; color: #0b1220;
        }
        .gia-h3 {
          margin: clamp(26px,2.8vw,36px) 0 12px;
          font-size: clamp(17px,1.5vw,21px); font-weight: 760; line-height: 1.35;
          letter-spacing: -.015em; color: #16233a;
        }
        .gia-link { color: #1360ee; font-weight: 600; text-decoration: none; }
        .gia-link:hover { text-decoration: underline; }
        .gia-h3 .gia-link { font-weight: inherit; }

        .gia-figure { margin: clamp(26px,3vw,40px) 0; }
        .gia-img { display: block; width: 100%; height: auto; border-radius: 16px; border: 1px solid #e7ecf6; background: #f4f7fd; }

        .gia-video {
          position: relative; margin: clamp(26px,3vw,40px) 0; border-radius: 18px; overflow: hidden;
          background: #0b1220; aspect-ratio: 16 / 9;
        }
        .gia-video video { display: block; width: 100%; height: 100%; object-fit: contain; background: #0b1220; }
        .gia-video-toggle {
          position: absolute; inset: 50% auto auto 50%; transform: translate(-50%, -50%);
          display: grid; place-items: center; width: clamp(48px,6vw,72px); aspect-ratio: 1;
          border: 2px solid #fff; border-radius: 50%; background: transparent; color: #fff; cursor: pointer;
          transition: opacity .18s ease;
        }
        .gia-video-toggle svg { width: 58%; height: 58%; filter: drop-shadow(0 2px 4px rgba(0,0,0,.75)); }
        .gia-video[data-controls-visible="false"] .gia-video-toggle { opacity: 0; pointer-events: none; }
        .gia-video-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { .gia-video-toggle { transition: none; } }

        .gia-stats {
          display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 12px;
          margin: 4px 0 26px; padding: 0; list-style: none;
        }
        .gia-stats li {
          padding: 16px 18px; border-radius: 14px; border: 1px solid #dfe8fb; background: #f6f9ff;
          font-size: var(--f-16); font-weight: 750; line-height: 1.45; color: #1360ee;
        }
        @media (max-width: 560px) { .gia-stats { grid-template-columns: 1fr; } }

        .gia-split {
          display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr);
          gap: clamp(24px,3.2vw,52px); align-items: center; margin: clamp(10px,1.4vw,18px) 0 clamp(18px,2vw,28px);
        }
        .gia-split-figure { margin: 0; }
        .gia-split[data-side='right'] .gia-split-figure { order: 2; }
        .gia-split-body > :first-child { margin-top: 0; }
        .gia-split-body > :last-child { margin-bottom: 0; }
        @media (max-width: 900px) {
          .gia-split { grid-template-columns: 1fr; gap: clamp(16px,3vw,24px); }
          .gia-split[data-side='right'] .gia-split-figure { order: 0; }
        }

        .gia-quote {
          margin: clamp(30px,3.4vw,44px) 0 18px; padding: 6px 0 6px clamp(18px,2vw,28px);
          border-left: 4px solid #1360ee;
          font-size: clamp(24px,2.6vw,38px); font-weight: 400; line-height: 1.25; letter-spacing: -.02em; color: #16233a;
        }
        .gia-quote strong { display: block; font-weight: 800; color: #1360ee; }
        .gia-btn {
          display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
          font-size: var(--f-14-5); font-weight: 700; padding: 14px 24px; border-radius: 11px;
          background: #1360ee; color: #fff; box-shadow: 0 12px 24px -12px rgba(19,96,238,.85);
          transition: transform .18s ${EASE}, box-shadow .18s ${EASE};
        }
        .gia-btn:hover { transform: translateY(-2px); box-shadow: 0 16px 30px -12px rgba(19,96,238,.9); }
        .gia-btn:focus-visible { outline: 2px solid #1360ee; outline-offset: 3px; }

        .gia-faq { margin-top: clamp(48px,5vw,72px); padding-top: clamp(32px,3.6vw,48px); border-top: 1px solid #eef1f7; }
        .gia-faq .gia-h2 { margin-top: 0; }
        .gia-faq-item { padding: 18px 0; border-bottom: 1px solid #eef1f7; }
        .gia-faq-item .gia-h3 { margin: 0 0 8px; }
        .gia-faq-item .gia-p { margin: 0; font-size: var(--f-16); }

        @media (prefers-reduced-motion: reduce) { .gia-btn { transition: none; } }
      `}</style>

      <div className="gia-crumbs-bar">
        <nav className="gia-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Chevron />
          <Link href="/about/newsroom">Newsroom</Link>
          <Chevron />
          <Link href={EVENTS_BASE}>Events</Link>
          <Chevron />
          <span className="cur" aria-current="page">{INSIGHTS_META.h1}</span>
        </nav>
      </div>

      <div className="gia-wrap">
        <header className="gia-head">
          <span className="gia-kicker">Events / GITEX GLOBAL 2026</span>
          <h1 className="gia-h1">{INSIGHTS_META.h1}</h1>
          <div className="gia-byline">
            <div className="gia-author">
              <span className="gia-author-name">{INSIGHTS_AUTHOR.name}</span>
              <a
                className="gia-linkedin"
                href={INSIGHTS_AUTHOR.linkedin}
                target="_blank"
                rel="author noopener noreferrer"
                aria-label={`${INSIGHTS_AUTHOR.name} on LinkedIn (opens in a new tab)`}
              >
                <LinkedInIcon />
                LinkedIn
              </a>
            </div>
            <span className="gia-role">{INSIGHTS_AUTHOR.role}</span>
            <p className="gia-dates" style={{ margin: 0 }}>
              <span>
                Published: <time dateTime={INSIGHTS_META.published}>{INSIGHTS_META.publishedLabel}</time>
              </span>
              <i aria-hidden="true" />
              <span>Coverage: {INSIGHTS_META.coverage}</span>
            </p>
          </div>
        </header>

        <figure className="gia-cover">
          <Image src={stand.src} alt={stand.alt} width={stand.width} height={stand.height} sizes="(max-width: 1240px) 100vw, 1180px" priority />
        </figure>

        <div className="gia-body">
          {INSIGHTS_INTRO.map((segs, i) => (
            <Para key={i} segs={segs} />
          ))}

          <GitexInsightsVideo {...INSIGHTS_VIDEO} />

          <h2 className="gia-h2">{INSIGHTS_PLATFORM.h2}</h2>
          {INSIGHTS_PLATFORM.before.map((t) => (
            <p key={t} className="gia-p">{t}</p>
          ))}
          <ul className="gia-stats">
            {INSIGHTS_PLATFORM.stats.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {INSIGHTS_PLATFORM.after.map((t) => (
            <p key={t} className="gia-p">{t}</p>
          ))}
          <Photo image={plaza} sizes="(max-width: 1240px) 100vw, 1180px" />

          <h2 className="gia-h2">{INSIGHTS_VISION.h2}</h2>
          <Split image={demo} side="left">
            {INSIGHTS_VISION.body.map((t) => (
              <p key={t} className="gia-p">{t}</p>
            ))}
          </Split>

          <h2 className="gia-h2">{INSIGHTS_INDUSTRIES.h2}</h2>
          {INSIGHTS_INDUSTRIES.body.map((segs, i) => (
            <Para key={i} segs={segs} />
          ))}

          <h2 className="gia-h2">{INSIGHTS_CUSTOMERS.h2}</h2>
          <p className="gia-p">{INSIGHTS_CUSTOMERS.intro}</p>
          {INSIGHTS_CUSTOMERS.stories.map((story) => (
            <section key={story.image} aria-labelledby={`gia-${story.image}`}>
              <h3 className="gia-h3" id={`gia-${story.image}`}><InlineText segs={story.h3} /></h3>
              <Split image={INSIGHTS_IMAGES[story.image]} side={story.side}>
                {story.body.map((paragraph, i) => (
                  <Para key={i} segs={typeof paragraph === 'string' ? [paragraph] : paragraph} />
                ))}
              </Split>
            </section>
          ))}

          <h2 className="gia-h2">{INSIGHTS_AI.h2}</h2>
          {INSIGHTS_AI.body.map((t) => (
            <p key={t} className="gia-p">{t}</p>
          ))}

          <h2 className="gia-h2">{INSIGHTS_CLOSING.h2}</h2>
          {INSIGHTS_CLOSING.body.map((t) => (
            <p key={t} className="gia-p">{t}</p>
          ))}
          <blockquote className="gia-quote">
            {INSIGHTS_CLOSING.quote[0]}
            <strong>{INSIGHTS_CLOSING.quote[1]}</strong>
          </blockquote>
          <p className="gia-p">{INSIGHTS_CLOSING.cta}</p>
          <Link href={INSIGHTS_CLOSING.button.href} className="gia-btn">
            {INSIGHTS_CLOSING.button.text} <span aria-hidden="true">→</span>
          </Link>

          <section className="gia-faq" aria-labelledby="gia-faq-title">
            <h2 className="gia-h2" id="gia-faq-title">Frequently Asked Questions</h2>
            {INSIGHTS_FAQS.map((f) => (
              <div key={f.q} className="gia-faq-item">
                <h3 className="gia-h3">{f.q}</h3>
                <p className="gia-p">{f.a}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </article>
  )
}
