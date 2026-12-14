'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { GalleryPhoto } from './gitex-2026-gallery'

const EASE = 'cubic-bezier(.22,.61,.36,1)'

function Chevron({ dir = 'right', size = 14 }: { dir?: 'left' | 'right'; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points={dir === 'right' ? '9 18 15 12 9 6' : '15 18 9 12 15 6'} />
    </svg>
  )
}

export type PhotoGalleryProps = {
  title: string
  intro: string
  /** Short facts under the intro, e.g. dates, venue, stand. */
  meta: string[]
  photos: GalleryPhoto[]
  /** Optional "Read the event story" link. */
  storyHref?: string
}

/**
 * Masonry photo gallery: CSS columns keep every photo at its own aspect ratio
 * (portrait, landscape and panoramas mix without cropping). Clicking a photo
 * opens a full-screen viewer with previous/next, keyboard and swipe support.
 */
export default function PhotoGallery({ title, intro, meta, photos, storyHref }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null)
  const tiles = useRef<(HTMLButtonElement | null)[]>([])
  const closeButton = useRef<HTMLButtonElement | null>(null)
  const lastOpened = useRef<number | null>(null)
  const swipeStart = useRef<number | null>(null)
  const count = photos.length

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (delta: number) => setOpen((current) => (current === null ? current : (current + delta + count) % count)),
    [count],
  )

  // While the viewer is open: lock page scroll, focus the close button and
  // handle Escape / arrow keys. On close, focus returns to the photo opened last.
  const isOpen = open !== null
  useEffect(() => {
    if (!isOpen) {
      if (lastOpened.current !== null) tiles.current[lastOpened.current]?.focus()
      return
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      else if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, close, step])

  const current = open === null ? null : photos[open]

  return (
    <section className="pg">
      <style href="nr-photogallery" precedence="medium">{`
        .pg { background: #fff; }
        .pg-crumbs-bar { border-bottom: 1px solid #eef1f7; }
        .pg-crumbs {
          display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
          max-width: var(--w-1320); margin: 0 auto; padding: 16px 28px;
          font-size: var(--f-13-5); color: #6e6e73;
        }
        .pg-crumbs a { color: #1d1d1f; font-weight: 600; text-decoration: none; transition: color .18s ease; }
        .pg-crumbs a:hover { color: #1360ee; }
        .pg-crumbs svg { color: #b8bcc4; flex-shrink: 0; }
        .pg-crumbs .cur { color: #8e8e93; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

        .pg-wrap { max-width: var(--w-1320); margin: 0 auto; padding: 0 28px clamp(48px,6vw,88px); }
        .pg-head { padding: clamp(28px,3.6vw,48px) 0 clamp(24px,3vw,36px); max-width: 820px; }
        .pg-kicker {
          display: block; margin-bottom: 14px;
          font-size: var(--f-13); font-weight: 800; letter-spacing: .08em;
          color: #1360ee; text-transform: uppercase;
        }
        .pg-kicker::before {
          content: ''; display: block; width: 34px; height: 3px;
          background: #1360ee; border-radius: 2px; margin-bottom: 12px;
        }
        .pg-h1 {
          margin: 0 0 14px; font-size: clamp(26px, 3.1vw, 46px); font-weight: 800;
          line-height: 1.15; letter-spacing: -.026em; color: #0b1220;
        }
        .pg-intro { margin: 0 0 18px; font-size: var(--f-16); line-height: 1.75; color: #4b5464; }
        .pg-meta { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin: 0 0 22px; padding: 0; list-style: none; font-size: var(--f-13); color: #7a8394; }
        .pg-meta li { display: inline-flex; align-items: center; gap: 10px; }
        .pg-meta li + li::before { content: ''; width: 3px; height: 3px; border-radius: 50%; background: #c6cddb; }
        .pg-story {
          display: inline-flex; align-items: center; gap: 6px; text-decoration: none;
          font-size: var(--f-13-5); font-weight: 700; padding: 12px 20px; border-radius: 11px;
          background: #fff; color: #1360ee; border: 1.5px solid #cfdcf5;
          transition: transform .18s ${EASE}, background .18s ${EASE}, border-color .18s ${EASE};
        }
        .pg-story:hover { background: #f2f6fd; border-color: #1360ee; transform: translateY(-2px); }

        /* Masonry: columns fill top to bottom; each photo keeps its own shape. */
        .pg-grid { columns: 4 260px; column-gap: clamp(10px,1.4vw,18px); }
        .pg-tile {
          position: relative; display: block; width: 100%; padding: 0; margin: 0 0 clamp(10px,1.4vw,18px);
          border: 0; border-radius: 14px; overflow: hidden; cursor: zoom-in;
          background: #eef3fb; break-inside: avoid; -webkit-column-break-inside: avoid;
          box-shadow: 0 1px 2px rgba(11,18,32,.06);
          transition: transform .25s ${EASE}, box-shadow .25s ${EASE};
        }
        .pg-tile img { display: block; width: 100%; height: auto; transition: transform .45s ${EASE}; }
        .pg-tile:hover { transform: translateY(-2px); box-shadow: 0 18px 36px -18px rgba(11,18,32,.45); }
        .pg-tile:hover img { transform: scale(1.03); }
        .pg-tile:focus-visible { outline: 3px solid #1360ee; outline-offset: 3px; }
        .pg-tile-cap {
          position: absolute; left: 0; right: 0; bottom: 0; padding: 26px 14px 12px;
          font-size: var(--f-13); font-weight: 600; line-height: 1.4; color: #fff; text-align: left;
          background: linear-gradient(to top, rgba(8,22,50,.82), rgba(8,22,50,0));
          opacity: 0; transform: translateY(6px); transition: opacity .25s ${EASE}, transform .25s ${EASE};
        }
        .pg-tile:hover .pg-tile-cap, .pg-tile:focus-visible .pg-tile-cap { opacity: 1; transform: none; }
        @media (hover: none) { .pg-tile-cap { opacity: 1; transform: none; } }
        .pg-empty { padding: 48px 0; text-align: center; font-size: var(--f-15); color: #6b7484; }

        /* Full-screen viewer */
        .pg-viewer {
          position: fixed; inset: 0; z-index: 100001; display: grid; grid-template-rows: auto minmax(0,1fr) auto;
          background: rgba(6,12,24,.94); color: #fff; animation: pg-fade .2s ${EASE};
        }
        @keyframes pg-fade { from { opacity: 0; } to { opacity: 1; } }
        .pg-viewer-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px clamp(14px,2vw,24px); font-size: var(--f-13-5); color: rgba(255,255,255,.75); }
        .pg-viewer-stage { position: relative; display: flex; align-items: center; justify-content: center; min-height: 0; padding: 0 clamp(8px,6vw,88px); }
        .pg-viewer-stage img { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; border-radius: 8px; user-select: none; }
        .pg-viewer-cap { min-height: 52px; padding: 12px 24px 20px; text-align: center; font-size: var(--f-14); line-height: 1.5; color: rgba(255,255,255,.85); }
        .pg-icon-btn {
          display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,.22); background: rgba(255,255,255,.08); color: #fff; cursor: pointer;
          transition: background .18s ${EASE}, border-color .18s ${EASE};
        }
        .pg-icon-btn:hover { background: rgba(255,255,255,.18); border-color: rgba(255,255,255,.4); }
        .pg-icon-btn:focus-visible { outline: 3px solid #4d94ff; outline-offset: 2px; }
        .pg-nav { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; }
        .pg-nav--prev { left: clamp(8px,1.6vw,24px); }
        .pg-nav--next { right: clamp(8px,1.6vw,24px); }
        @media (max-width: 640px) {
          .pg-nav { top: auto; bottom: 8px; transform: none; }
          .pg-viewer-stage { padding-bottom: 60px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pg-tile, .pg-tile img, .pg-tile-cap, .pg-story { transition: none; }
          .pg-viewer { animation: none; }
        }
      `}</style>

      <div className="pg-crumbs-bar">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Chevron />
          <Link href="/about/newsroom">Newsroom</Link>
          <Chevron />
          <span>Gallery</span>
          <Chevron />
          <span className="cur" aria-current="page">{title}</span>
        </nav>
      </div>

      <div className="pg-wrap">
        <header className="pg-head">
          <span className="pg-kicker">Gallery</span>
          <h1 className="pg-h1">{title}</h1>
          <p className="pg-intro">{intro}</p>
          <ul className="pg-meta">
            {meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
            {count > 0 && <li>{count} photo{count === 1 ? '' : 's'}</li>}
          </ul>
          {storyHref && (
            <Link href={storyHref} className="pg-story">
              Read the event story <Chevron size={15} />
            </Link>
          )}
        </header>

        {count === 0 ? (
          <p className="pg-empty">Photos are coming soon.</p>
        ) : (
          <div className="pg-grid">
            {photos.map((photo, index) => (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                className="pg-tile"
                ref={(node) => {
                  tiles.current[index] = node
                }}
                onClick={() => {
                  lastOpened.current = index
                  setOpen(index)
                }}
                aria-label={`Open photo ${index + 1} of ${count}: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, (max-width: 1200px) 33vw, 320px"
                />
                {photo.caption && <span className="pg-tile-cap" aria-hidden="true">{photo.caption}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {current && open !== null && (
        <div
          className="pg-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${open + 1} of ${count}`}
          onClick={(event) => {
            // Clicking the dark background (not the photo or a button) closes the viewer.
            if (event.target === event.currentTarget || (event.target as HTMLElement).classList.contains('pg-viewer-stage')) close()
          }}
          onTouchStart={(event) => {
            swipeStart.current = event.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            const start = swipeStart.current
            const end = event.changedTouches[0]?.clientX
            swipeStart.current = null
            if (start === null || end === undefined || Math.abs(end - start) < 50) return
            step(end < start ? 1 : -1)
          }}
        >
          <div className="pg-viewer-bar">
            <span aria-live="polite">
              {open + 1} / {count}
            </span>
            <button ref={closeButton} type="button" className="pg-icon-btn" onClick={close} aria-label="Close photo viewer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="pg-viewer-stage">
            {count > 1 && (
              <button type="button" className="pg-icon-btn pg-nav pg-nav--prev" onClick={() => step(-1)} aria-label="Previous photo">
                <Chevron dir="left" size={22} />
              </button>
            )}
            <Image
              key={current.src + open}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              priority
            />
            {count > 1 && (
              <button type="button" className="pg-icon-btn pg-nav pg-nav--next" onClick={() => step(1)} aria-label="Next photo">
                <Chevron size={22} />
              </button>
            )}
          </div>
          <p className="pg-viewer-cap">{current.caption ?? ''}</p>
        </div>
      )}
    </section>
  )
}
