import Image from 'next/image'
import { INTRO } from './gitex-2026-content'
import { Rich } from './GitexText'

export default function GitexIntro() {
  const [lead, ...rest] = INTRO

  return (
    <section className="gxb-sec gxi">
      <style href="gitex-2026-intro" precedence="medium">{`
        .gxi {
          padding-top: clamp(48px,6vw,96px);
        }

        .gxi-grid {
          display: grid;
          grid-template-columns: minmax(0,1.12fr) minmax(0,.88fr);
          gap: clamp(36px,5vw,88px);
          align-items: center;
        }

        .gxi-lead {
          margin: 0 0 clamp(20px,2vw,30px);
          color: #0d1f4f;
          font-weight: 600;
          font-size: max(clamp(21px,2vw,30px), min(1.75vw,42px));
          line-height: 1.42;
          letter-spacing: -.01em;
        }

        .gxi-image {
          position: relative;
          width: 100%;
        }

        .gxi-image img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        @media (max-width: 900px) {
          .gxi-grid {
            grid-template-columns: 1fr;
          }

          .gxi-image {
            max-width: 600px;
            width: 100%;
            margin: 0 auto;
          }
        }
      `}</style>

      <div className="gxb-wrap gxi-grid">
        <div data-reveal>
          <p className="gxi-lead">
            <Rich para={lead} />
          </p>

          {rest.map((p, i) => (
            <p key={i} className="gxb-p">
              <Rich para={p} />
            </p>
          ))}
        </div>

        <div
          className="gxi-image"
          data-reveal="zoom"
          data-reveal-delay="120"
        >
          <Image
            src="/newsroom/events/gitex-global-2026/Smart-Logistics-Laptop-Dashboard.webp"
            alt="Smart logistics and fleet management dashboard"
            width={1200}
            height={1200}
            sizes="(max-width: 900px) 100vw, 45vw"
          />
        </div>
      </div>
    </section>
  )
}