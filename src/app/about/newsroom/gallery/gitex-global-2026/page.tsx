import type { Metadata } from 'next'
import ScrollReveal from '@/components/software/ScrollReveal'
import SoftwareNavbar from '@/components/software/SoftwareNavbar'
import PhotoGallery from '@/components/about/newsroom/gallery/PhotoGallery'
import NewsroomSubscribe from '@/components/about/newsroom/NewsroomSubscribe'
import AboutPillarNav from '@/components/about/AboutPillarNav'
import Footer from '@/components/layouts/Footer'
import { GITEX_2026_GALLERY, GITEX_2026_PHOTOS } from '@/components/about/newsroom/gallery/gitex-2026-gallery'
import { GITEX_ASSETS } from '@/components/about/newsroom/events/gitex-2026/gitex-2026-data'
import { GITEX_2026_GALLERY_HREF, GITEX_2026_HREF } from '@/components/about/newsroom/newsroom-data'
import { siteConfig, siteUrl } from '@/config/site'

// GITEX GLOBAL 2026 photo gallery. A temporary, hand-made page until galleries
// come from the CMS; the photos are listed in gitex-2026-gallery.ts.
const TITLE = 'GITEX GLOBAL 2026 Photo Gallery | LOCATOR'
const DESCRIPTION =
  'Photos of LOCATOR at GITEX GLOBAL 2026 in Dubai (7–11 Dec): live fleet management demos at Stand H15-5, Hall S15, and the team on the show floor.'
// Social share image: the LOCATOR x GITEX GLOBAL 2026 poster used by the event page.
const SHARE_IMAGE = {
  url: `${GITEX_ASSETS}/locator-gitex-global-2026-stand-h15-5.jpg`,
  width: 1200,
  height: 630,
  alt: 'LOCATOR at GITEX GLOBAL 2026, Stand H15-5, Hall S15, 7–11 December 2026',
}

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: GITEX_2026_GALLERY_HREF },
  // Page-level openGraph/twitter replace the layout's objects wholesale, so the
  // site name and locale are restated here.
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: GITEX_2026_GALLERY_HREF,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
}

export default function GitexGlobal2026GalleryPage() {
  const url = `${siteUrl}${GITEX_2026_GALLERY_HREF}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageGallery',
        '@id': `${url}#gallery`,
        name: GITEX_2026_GALLERY.title,
        description: DESCRIPTION,
        url,
        inLanguage: 'en-AE',
        publisher: { '@type': 'Organization', name: siteConfig.name, url: siteUrl },
        image: GITEX_2026_PHOTOS.map((photo) => ({
          '@type': 'ImageObject',
          contentUrl: `${siteUrl}${photo.src}`,
          caption: photo.caption ?? photo.alt,
          width: photo.width,
          height: photo.height,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Newsroom', item: `${siteUrl}/about/newsroom` },
          { '@type': 'ListItem', position: 3, name: GITEX_2026_GALLERY.title, item: url },
        ],
      },
    ],
  }

  return (
    <main style={{ background: '#ffffff', minHeight: '100vh', overflowX: 'clip' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <ScrollReveal />
      <SoftwareNavbar />
      <PhotoGallery
        title={GITEX_2026_GALLERY.title}
        intro={GITEX_2026_GALLERY.intro}
        meta={[GITEX_2026_GALLERY.dates, GITEX_2026_GALLERY.venue, GITEX_2026_GALLERY.stand]}
        photos={GITEX_2026_PHOTOS}
        storyHref={GITEX_2026_HREF}
      />
      <NewsroomSubscribe />
      <AboutPillarNav current="newsroom" />
      <Footer />
    </main>
  )
}
