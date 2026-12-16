// GITEX GLOBAL 2026 photo gallery (/about/newsroom/gallery/gitex-global-2026).
//
// HOW TO ADD THE REAL PHOTOS
// 1. Put the files in public/newsroom/gallery/gitex-global-2026/
//    (web-ready .webp or .jpg, ideally no wider than 2400 px).
// 2. Replace GITEX_2026_PHOTOS below with one entry per photo, in the order
//    you want them shown. `src` is the path after /public, for example
//    `${GITEX_2026_GALLERY_ASSETS}/stand-opening.webp`.
// 3. `width` and `height` are the file's real pixel size (right-click the file >
//    Properties > Details on Windows). They keep each photo's shape in the
//    masonry grid, so portrait and landscape photos both fit without cropping.
// 4. `alt` describes what is in the photo (for screen readers and Google Images).
//    `caption` is optional text shown on hover and in the full-screen viewer.
//
// Everything in GITEX_2026_PHOTOS right now is PLACEHOLDER content: existing
// site images in mixed sizes, so the page can be reviewed before the event
// photos arrive. Replace all of it before publishing.

export const GITEX_2026_GALLERY_ASSETS = '/newsroom/gallery/gitex-global-2026'

export type GalleryPhoto = {
  /** Path under /public, e.g. `${GITEX_2026_GALLERY_ASSETS}/stand-opening.webp`. */
  src: string
  /** Describes the photo. Required. */
  alt: string
  /** The file's real pixel width and height. */
  width: number
  height: number
  /** Optional line shown on hover and in the full-screen viewer. */
  caption?: string
}

export const GITEX_2026_GALLERY = {
  title: 'GITEX GLOBAL 2026 Photo Gallery',
  intro:
    'A look back at LOCATOR at GITEX GLOBAL 2026 in Dubai: live demos at our stand, conversations with fleet and operations leaders, and the team behind them.',
  dates: '7–11 December 2026',
  venue: 'Dubai World Trade Centre & Expo City Dubai',
  stand: 'Stand H15-5, Hall S15',
}

export const GITEX_2026_PHOTOS: GalleryPhoto[] = [
  // ── PLACEHOLDERS: replace everything below with the real event photos ──
  {
    src: '/newsroom/gallery/gitex-global-2026/Image1.jpeg',
    alt: 'LOCATOR at GITEX GLOBAL 2026 artwork',
    width: 1536,
    height: 1024,
    caption: 'Placeholder: landscape photo',
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image2.jpeg',
    alt: 'LOCATOR team member poster for GITEX GLOBAL 2026',
    width: 1081,
    height: 1350,
    caption: 'Placeholder: portrait photo',
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image3.jpeg',
    alt: 'Excavator on a construction site',
    width: 1500,
    height: 1000,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image4.jpeg',
    alt: 'LOCATOR at GITEX GLOBAL 2026 portrait artwork',
    width: 1080,
    height: 1800,
    caption: 'Placeholder: tall portrait photo',
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image5.jpeg',
    alt: 'LOCATOR at GITEX GLOBAL 2026, Stand H15-5, Hall S15',
    width: 1200,
    height: 630,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image6.jpeg',
    alt: 'LOCATOR team member poster for GITEX GLOBAL 2026',
    width: 1081,
    height: 1350,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image7.jpeg',
    alt: 'Live fleet map in the LOCATOR platform',
    width: 1400,
    height: 1280,
    caption: 'Placeholder: almost square photo',
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image8.jpeg',
    alt: 'GITEX GLOBAL 2026 banner',
    width: 3058,
    height: 1120,
    caption: 'Placeholder: wide panorama',
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image9.jpeg',
    alt: 'Facility service technician beside a service van',
    width: 1500,
    height: 1000,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image10.jpeg',
    alt: 'LOCATOR social media post',
    width: 1152,
    height: 1440,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image11.jpeg',
    alt: 'VisionX 2035 Summit stage',
    width: 2048,
    height: 1288,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image12.jpeg',
    alt: 'LOCATOR team member poster for GITEX GLOBAL 2026',
    width: 1081,
    height: 1350,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image13.jpeg',
    alt: 'Rental car being checked on return at a branch',
    width: 1500,
    height: 1000,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image14.jpeg',
    alt: 'LOCATOR LinkedIn post banner',
    width: 1280,
    height: 533,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image15.jpeg',
    alt: 'Route playback in the LOCATOR platform',
    width: 1400,
    height: 1284,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image16.jpeg',
    alt: 'Pallets prepared for a partial delivery',
    width: 1500,
    height: 1000,
  },
  {
    src: '/newsroom/gallery/gitex-global-2026/Image17.jpeg',
    alt: 'Facility management fleet',
    width: 1600,
    height: 786,
  },
]
