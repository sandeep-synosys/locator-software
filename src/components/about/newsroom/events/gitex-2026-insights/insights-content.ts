/* "LOCATOR at GITEX GLOBAL 2026: Connecting Industry Needs with Intelligent
   Solutions": the post-show event article. Copy, headings, alt text, meta title,
   meta description, slug and byline follow the developer brief
   (LOCATOR_GITEX_Developer_Final_Continuous.pdf). The brief's editorial notes
   are not published. */

import { GITEX_2026_HREF } from '../../newsroom-data'

export type Seg = string | { text: string; href: string; newTab?: boolean }

export const INSIGHTS_ASSETS = '/newsroom/events/locator-gitex-global-2026-industry-insights'

export const INSIGHTS_META = {
  title: 'LOCATOR at GITEX GLOBAL 2026: Beyond Fleet Tracking',
  description:
    'Explore LOCATOR’s transformation towards AI-powered IoT, intelligent telematics and industry-specific solutions at GITEX GLOBAL 2026 in Dubai.',
  h1: 'LOCATOR at GITEX GLOBAL 2026: Connecting Industry Needs with Intelligent Solutions',
  /** Publication date (16 December 2026, confirmed). */
  published: '2026-12-16',
  publishedLabel: '16 December 2026',
  coverage: '8–9 December 2026',
}

export const INSIGHTS_AUTHOR = {
  name: 'Saad Nizarudeen',
  role: 'Marketing Lead | LOCATOR',
  linkedin: 'https://www.linkedin.com/in/saad-nizarudeen-694624175/',
}

export type InsightsImage = { src: string; alt: string; width: number; height: number }

export const INSIGHTS_IMAGES = {
  stand: {
    src: `${INSIGHTS_ASSETS}/locator-gitex-global-2026-exhibition-stand-v3.webp`,
    alt: 'LOCATOR exhibition stand at GITEX GLOBAL 2026',
    width: 1280,
    height: 960,
  },
  plaza: {
    src: `${INSIGHTS_ASSETS}/gitex-global-2026-entrance-plaza-expo-city-dubai.webp`,
    alt: 'GITEX GLOBAL 2026 entrance plaza at Expo City Dubai',
    width: 1824,
    height: 862,
  },
  demo: {
    src: `${INSIGHTS_ASSETS}/locator-gitex-2026-fleet-management-demo.webp`,
    alt: 'LOCATOR platform demonstration at GITEX',
    width: 1448,
    height: 1086,
  },
  wasl: {
    src: `${INSIGHTS_ASSETS}/locator-gitex-2026-wasl-properties.webp`,
    alt: 'Wasl Properties team visiting LOCATOR',
    width: 2000,
    height: 1334,
  },
  visiontech: {
    src: `${INSIGHTS_ASSETS}/locator-gitex-2026-visiontech-systems.webp`,
    alt: 'Visiontech Systems International LLC team visiting LOCATOR',
    width: 2000,
    height: 1333,
  },
} satisfies Record<string, InsightsImage>

/** The exhibition film: a 1080p web copy of the supplied video, with a still from it as the poster. */
export const INSIGHTS_VIDEO = {
  src: `${INSIGHTS_ASSETS}/locator-gitex-global-2026.mp4`,
  poster: `${INSIGHTS_ASSETS}/locator-gitex-global-2026-video-thumpnail.webp`,
  title: 'LOCATOR at GITEX GLOBAL 2026',
  description: 'Highlights from the LOCATOR stand at GITEX GLOBAL 2026, Dubai Exhibition Centre, Expo City Dubai.',
  /** ISO 8601 duration (23 seconds). */
  duration: 'PT23S',
}

export const INSIGHTS_INTRO: Seg[][] = [
  ['On 8 December 2026, the exhibition of the 46th edition of GITEX GLOBAL opened at the Dubai Exhibition Centre, Expo City Dubai, bringing together technology leaders, enterprises, innovators and government organisations from around the world.'],
  ['At Hall S15, Stand H15-5, LOCATOR welcomed customers, industry professionals and technology partners, presenting its transformation beyond conventional GPS tracker solutions towards AI-powered IoT, intelligent telematics and industry-specific operational solutions.'],
  ['Building on the vision introduced in our earlier article, ', { text: 'Beyond Tracking, Towards Smarter Decisions', href: GITEX_2026_HREF }, ', the first two days of the exhibition brought this direction into direct conversations with businesses and technology professionals.'],
]

export const INSIGHTS_PLATFORM = {
  h2: 'A Global Platform for Technology and Business Transformation',
  before: [
    'GITEX GLOBAL 2026 marked a significant milestone with its exhibition moving to the Dubai Exhibition Centre for the first time.',
    'Together with Expand North Star, the event brought together:',
  ],
  stats: ['6,000+ exhibitors', '10,000+ technology brands', 'Participants from over 180 countries', '46 exhibition halls'],
  after: [
    'Artificial intelligence, robotics, enterprise automation, smart mobility and connected technologies were among the prominent themes shaping the exhibition.',
    'The growing convergence of these technologies reflects a broader shift towards integrated systems that address practical business challenges, particularly for industries dependent on vehicles, machinery, assets and mobile workforces.',
  ],
}

export const INSIGHTS_VISION = {
  h2: 'Beyond Tracking: Bringing Our Vision to the Industry',
  body: [
    'LOCATOR’s participation at GITEX GLOBAL 2026 marked an important step in its transformation towards AI-powered IoT, intelligent telematics and industry-specific operational solutions.',
    'The focus extends beyond managing vehicles and assets to connecting the broader business processes they support, including resource utilisation, service delivery, operational costs and workforce coordination.',
    'By integrating GPS tracker data with intelligent software platforms, businesses can gain a more comprehensive understanding of their operations.',
    'At GITEX, LOCATOR presented this strategic direction, supported by its expertise in connected technologies and in-house software development. Discussions during the first two days explored how these capabilities could address specific business requirements.',
  ],
}

/* Industry names link to the industry pages that exist today (Construction,
   Rental & Leasing, Transportation & Logistics). Facility Management, General
   Trading & FMCG and Staff Transport have no page yet, so they stay plain text. */
export const INSIGHTS_INDUSTRIES: { h2: string; body: Seg[][] } = {
  h2: 'Understanding the Operational Needs of Different Industries',
  body: [
    ['Every industry operates within a distinct environment, with its own workflows, service commitments and business priorities.'],
    ['LOCATOR’s industry-focused approach recognises these differences by developing solutions around the business processes that vehicles, assets and people support.'],
    ['For ', { text: 'Construction & Contracting', href: '/industries/construction' }, ', the focus extends to equipment utilisation, project costs and site operations. In Facility Management, it involves connecting field teams with service commitments and accountability.'],
    [{ text: 'Rental & Leasing', href: '/industries/rental-leasing' }, ' businesses require greater transparency throughout the vehicle lifecycle, while General Trading & FMCG businesses depend on coordination across distribution, deliveries and collections.'],
    ['The broader solution portfolio also addresses Staff Transport and ', { text: 'Transport & Logistics', href: '/industries/transportation-logistics' }, ', focusing on workforce mobility, service contracts and coordinated transport operations.'],
    ['The objective is to develop technology that aligns with how each industry operates, rather than applying a single approach across different business environments.'],
  ],
}

const waslLink = { text: 'Wasl Properties', href: 'https://www.wasl.ae/en', newTab: true }
const visiontechLink = {
  text: 'Visiontech Systems International LLC',
  href: 'https://www.visiontechme.com/index.php',
  newTab: true,
}

export const INSIGHTS_CUSTOMERS = {
  h2: 'Customer Engagement: Connecting Technology with Real Business Requirements',
  intro:
    'Direct engagement with customers remains an important part of LOCATOR’s development process. The exhibition enabled our team to discuss business challenges, demonstrate platform capabilities and gather feedback that can inform future solutions.',
  stories: [
    {
      h3: ['Exploring the Future of Facility Management with ', waslLink],
      image: 'wasl' as const,
      side: 'right' as const,
      body: [
        ['LOCATOR welcomed Mr. Nitish Sharma and the team from ', waslLink, ' to its exhibition stand.'],
        'The discussion focused on facility management operations, changing industry requirements and how intelligent technologies could support service delivery and workforce coordination.',
        'Their insights and feedback provided valuable inputs for consideration as LOCATOR continues developing its dedicated Facility Management solution.',
        'Discussions also explored potential areas of future collaboration and the application of artificial intelligence within facility management workflows.',
        'This engagement reflects the importance of involving customers in the development of technology designed around real business requirements.',
      ],
    },
    {
      h3: ['Strengthening Customer Relationships with ', visiontechLink],
      image: 'visiontech' as const,
      side: 'left' as const,
      body: [
        ['LOCATOR welcomed Mr. Yawar Saeed, CTO of ', visiontechLink, ', and his team to its exhibition stand.'],
        'As an existing client, Visiontech shared its expansion plans and upcoming projects in Saudi Arabia and Africa.',
        'The engagement included a walkthrough of LOCATOR’s platform modules, demonstrating its expanded capabilities and exploring potential B2B opportunities aligned with Visiontech’s growing business requirements.',
        'LOCATOR also committed to developing a customised module tailored to Visiontech’s specific requirements.',
        'The discussion demonstrated how existing customer relationships can evolve alongside LOCATOR’s expanding technology capabilities, creating opportunities for customised solutions and international business growth.',
      ],
    },
  ],
}

export const INSIGHTS_AI = {
  h2: 'AI and IoT: Connecting Physical Operations with Digital Intelligence',
  body: [
    'The growing adoption of artificial intelligence and IoT is changing how businesses manage physical assets and mobile operations.',
    'Integrating GPS tracker technology, connected sensors, intelligent telematics and software platforms allows businesses to bring multiple sources of information together.',
    'These technologies can support better resource utilisation, enhanced safety, proactive identification of inefficiencies and greater operational transparency.',
    'As a Synosys company, LOCATOR is focused on the practical application of AI-powered IoT and telematics, bridging physical enterprise operations with intelligent digital systems.',
    'The value lies not simply in collecting more data, but in enabling businesses to use that information effectively.',
  ],
}

export const INSIGHTS_CLOSING = {
  h2: 'Transforming Movement into Intelligent Growth',
  body: [
    'The first two days of GITEX GLOBAL 2026 brought LOCATOR’s strategic direction into direct engagement with customers, industry professionals and technology partners.',
    'From understanding facility management requirements with Wasl Properties to exploring international growth and customised solutions with Visiontech, these conversations illustrate how customer needs can shape technology development.',
    'As LOCATOR continues developing its industry-specific solutions, its purpose remains focused on transforming the movement of vehicles, assets and people into measurable business value.',
  ],
  quote: ['Transforming Movement into', 'Intelligent Growth.'],
  cta: 'Discover how LOCATOR’s AI-powered IoT and telematics capabilities address the unique operational needs of different industries.',
  button: { text: 'Explore Our Industries', href: '/industries' },
}

export const INSIGHTS_FAQS: { q: string; a: string }[] = [
  {
    q: 'What has LOCATOR specialised in for over 15 years?',
    a: 'For over 15 years, LOCATOR has specialised in GPS tracking, fleet management, vehicle and asset tracking, and telematics solutions, helping businesses improve operational visibility, safety and efficiency. Building on this established expertise, LOCATOR is now expanding its capabilities through AI-powered IoT, intelligent telematics and industry-specific operational solutions.',
  },
  {
    q: 'What was LOCATOR’s focus at GITEX GLOBAL 2026?',
    a: 'LOCATOR presented its transformation towards AI-powered IoT, intelligent telematics and industry-specific operational solutions, supported by its established fleet management capabilities.',
  },
  {
    q: 'Which industries does LOCATOR’s solution portfolio address?',
    a: 'LOCATOR’s industry-focused solution portfolio addresses Facility Management, Construction & Contracting, Rental & Leasing, General Trading & FMCG, Staff Transport, and Transport & Logistics.',
  },
  {
    q: 'How does LOCATOR go beyond a conventional GPS tracker?',
    a: 'LOCATOR extends location and movement data into broader business operations, connecting vehicles, assets, field teams and workflows to support operational efficiency, accountability and resource utilisation.',
  },
  {
    q: 'Are LOCATOR’s new industry-specific modules available?',
    a: 'The new industry-specific modules introduced ahead of GITEX GLOBAL 2026 are under development. Official launch dates have not been announced.',
  },
  {
    q: 'Where did LOCATOR participate at GITEX GLOBAL 2026?',
    a: 'LOCATOR exhibited at Hall S15, Stand H15-5, at the Dubai Exhibition Centre, Expo City Dubai, from 8 to 11 December 2026.',
  },
]
