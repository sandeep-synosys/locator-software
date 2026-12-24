import type { Metadata } from 'next'
import ScrollReveal from '@/components/software/ScrollReveal'
import SoftwareNavbar from '@/components/software/SoftwareNavbar'
import PhotoGallery from '@/components/about/newsroom/gallery/PhotoGallery'
import NewsroomSubscribe from '@/components/about/newsroom/NewsroomSubscribe'
import AboutPillarNav from '@/components/about/AboutPillarNav'
import Footer from '@/components/layouts/Footer'
import {
  DUBAI_RUN_2026_COVER,
  DUBAI_RUN_2026_GALLERY,
  DUBAI_RUN_2026_PHOTOS,
} from '@/components/about/newsroom/gallery/dubai-run-2026-gallery'
import { DUBAI_RUN_2026_GALLERY_HREF } from '@/components/about/newsroom/newsroom-data'
import { siteConfig, siteUrl } from '@/config/site'

// Dubai Run 2026 photo gallery. A temporary, hand-made page until galleries
// come from the CMS; the photos are listed in dubai-run-2026-gallery.ts.
const TITLE = 'Dubai Run 2026 Photo Gallery | LOCATOR'
const DESCRIPTION =
  'Photos of Team LOCATOR at Dubai Run 2026 (22 Nov), running with thousands on Sheikh Zayed Road: a morning of energy, fitness and team spirit.'
// Social share image: the team group photo used on the newsroom card.
const SHARE_IMAGE = {
  url: DUBAI_RUN_2026_COVER.src,
  width: DUBAI_RUN_2026_COVER.width,
  height: DUBAI_RUN_2026_COVER.height,
  alt: DUBAI_RUN_2026_COVER.alt,
}

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: DUBAI_RUN_2026_GALLERY_HREF },
  // Page-level openGraph/twitter replace the layout's objects wholesale, so the
  // site name and locale are restated here.
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    url: DUBAI_RUN_2026_GALLERY_HREF,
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

export default function DubaiRun2026GalleryPage() {
  const url = `${siteUrl}${DUBAI_RUN_2026_GALLERY_HREF}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ImageGallery',
        '@id': `${url}#gallery`,
        name: DUBAI_RUN_2026_GALLERY.title,
        description: DESCRIPTION,
        url,
        inLanguage: 'en-AE',
        publisher: { '@type': 'Organization', name: siteConfig.name, url: siteUrl },
        image: DUBAI_RUN_2026_PHOTOS.map((photo) => ({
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
          { '@type': 'ListItem', position: 3, name: DUBAI_RUN_2026_GALLERY.title, item: url },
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
        title={DUBAI_RUN_2026_GALLERY.title}
        intro={DUBAI_RUN_2026_GALLERY.intro}
        meta={[DUBAI_RUN_2026_GALLERY.date, DUBAI_RUN_2026_GALLERY.venue]}
        photos={DUBAI_RUN_2026_PHOTOS}
      />
      <NewsroomSubscribe />
      <AboutPillarNav current="newsroom" />
      <Footer />
    </main>
  )
}
