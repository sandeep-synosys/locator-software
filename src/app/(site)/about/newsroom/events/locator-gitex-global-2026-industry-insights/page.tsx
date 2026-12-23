import type { Metadata } from 'next'
import ScrollReveal from '@/components/software/ScrollReveal'
import SoftwareNavbar from '@/components/software/SoftwareNavbar'
import GitexInsightsArticle from '@/components/about/newsroom/events/gitex-2026-insights/GitexInsightsArticle'
import NewsroomSubscribe from '@/components/about/newsroom/NewsroomSubscribe'
import AboutPillarNav from '@/components/about/AboutPillarNav'
import Footer from '@/components/layouts/Footer'
import {
  INSIGHTS_AUTHOR,
  INSIGHTS_FAQS,
  INSIGHTS_IMAGES,
  INSIGHTS_META,
  INSIGHTS_VIDEO,
} from '@/components/about/newsroom/events/gitex-2026-insights/insights-content'
import { EVENTS_BASE, GITEX_2026_INSIGHTS_HREF } from '@/components/about/newsroom/newsroom-data'
import { siteConfig, siteUrl } from '@/config/site'

// Post-show GITEX GLOBAL 2026 article. Meta title, meta description, slug,
// headings, copy, alt text and byline follow the developer brief.
const { title: TITLE, description: DESCRIPTION, h1: H1, published: PUBLISHED } = INSIGHTS_META
const COVER = INSIGHTS_IMAGES.stand

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: GITEX_2026_INSIGHTS_HREF },
  authors: [{ name: INSIGHTS_AUTHOR.name, url: INSIGHTS_AUTHOR.linkedin }],
  // Page-level openGraph/twitter replace the layout's objects wholesale, so the
  // site name and locale are restated here.
  openGraph: {
    type: 'article',
    title: TITLE,
    description: DESCRIPTION,
    url: GITEX_2026_INSIGHTS_HREF,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    publishedTime: PUBLISHED,
    authors: [INSIGHTS_AUTHOR.linkedin],
    section: 'Events',
    images: [{ url: COVER.src, width: COVER.width, height: COVER.height, alt: COVER.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [COVER.src],
  },
}

export default function LocatorGitexGlobal2026IndustryInsightsPage() {
  const url = `${siteUrl}${GITEX_2026_INSIGHTS_HREF}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'NewsArticle',
        '@id': `${url}#article`,
        headline: H1,
        description: DESCRIPTION,
        image: Object.values(INSIGHTS_IMAGES).map((img) => `${siteUrl}${img.src}`),
        datePublished: PUBLISHED,
        dateModified: PUBLISHED,
        inLanguage: 'en-AE',
        articleSection: 'Events',
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        author: {
          '@type': 'Person',
          name: INSIGHTS_AUTHOR.name,
          jobTitle: 'Marketing Lead',
          url: INSIGHTS_AUTHOR.linkedin,
          sameAs: [INSIGHTS_AUTHOR.linkedin],
          worksFor: { '@type': 'Organization', name: siteConfig.name, url: siteUrl },
        },
        publisher: {
          '@type': 'Organization',
          name: siteConfig.name,
          url: siteUrl,
          logo: { '@type': 'ImageObject', url: `${siteUrl}/brand/logo.png` },
        },
        video: { '@id': `${url}#video` },
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: INSIGHTS_VIDEO.title,
        description: INSIGHTS_VIDEO.description,
        thumbnailUrl: [`${siteUrl}${INSIGHTS_VIDEO.poster}`],
        contentUrl: `${siteUrl}${INSIGHTS_VIDEO.src}`,
        uploadDate: PUBLISHED,
        duration: INSIGHTS_VIDEO.duration,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: INSIGHTS_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Newsroom', item: `${siteUrl}/about/newsroom` },
          { '@type': 'ListItem', position: 3, name: 'Events', item: `${siteUrl}${EVENTS_BASE}` },
          { '@type': 'ListItem', position: 4, name: H1, item: url },
        ],
      },
    ],
  }

  return (
    <main style={{ background: '#ffffff', minHeight: '100vh', overflowX: 'clip' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <ScrollReveal />
      <SoftwareNavbar />
      <GitexInsightsArticle />
      <NewsroomSubscribe />
      <AboutPillarNav current="newsroom" />
      <Footer />
    </main>
  )
}
