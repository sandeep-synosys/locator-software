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
// The photos below are the event photos, listed in the order they were taken.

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
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-stand-overview.webp`,
    alt: 'LOCATOR exhibition stand at GITEX GLOBAL 2026, with a large display screen, brochure rack, plants and seating',
    width: 3427,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-rental-vehicle-replacement-demo.webp`,
    alt: 'LOCATOR team member talking with a visitor in front of a screen showing LOCATOR’s vehicle replacement feature for rental fleets',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-welcoming-visitors.webp`,
    alt: 'LOCATOR team members welcoming visitors beside the video wall at the LOCATOR stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-laptop-demo-at-stand.webp`,
    alt: 'Visitors watching a LOCATOR platform demo on a laptop at a stand table',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-stand-meeting-with-visitor-1.webp`,
    alt: 'LOCATOR team in a seated meeting with a visitor in traditional Emirati dress at the stand, with LOCATOR brochures on the table',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-stand-meeting-with-visitor-2.webp`,
    alt: 'LOCATOR team member explaining fleet tracking to a visitor in traditional Emirati dress during a seated meeting at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-stand-meeting-with-visitor-3.webp`,
    alt: 'LOCATOR team members in discussion with a visitor in traditional Emirati dress around a table at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-conversation-with-visitor.webp`,
    alt: 'LOCATOR team member talking with a visitor holding a LOCATOR brochure in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-in-exhibition-hall.webp`,
    alt: 'LOCATOR team members talking together in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-conversation-at-stand.webp`,
    alt: 'LOCATOR team member chatting with a visitor at the LOCATOR stand',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitors-at-stand.webp`,
    alt: 'LOCATOR team members speaking with visitors at the entrance to the LOCATOR stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-guest-in-hall.webp`,
    alt: 'LOCATOR team members standing with a guest in traditional Emirati dress in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-photo-exhibition-hall-wide.webp`,
    alt: 'The LOCATOR team lined up for a group photo in the GITEX GLOBAL exhibition hall',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-group-photo-1.webp`,
    alt: 'LOCATOR team members smiling for a group photo in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-group-photo-2.webp`,
    alt: 'The LOCATOR team posing together in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitor-photo.webp`,
    alt: 'Two LOCATOR team members posing with a visitor at GITEX GLOBAL 2026',
    width: 3384,
    height: 2535,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-networking-1.webp`,
    alt: 'LOCATOR team members networking with visitors in the GITEX GLOBAL exhibition hall',
    width: 4972,
    height: 3730,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-networking-2.webp`,
    alt: 'LOCATOR team members in conversation with visitors in a busy exhibition aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-networking-3.webp`,
    alt: 'LOCATOR team member sharing a laugh with a visitor in the exhibition hall',
    width: 5614,
    height: 4211,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-demo-conversations-at-stand.webp`,
    alt: 'LOCATOR team members talking with visitors beside the screen at the LOCATOR stand',
    width: 2599,
    height: 1949,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-aisle-conversation-1.webp`,
    alt: 'LOCATOR team member reading a brochure while talking with visitors in the exhibition aisle',
    width: 5712,
    height: 4284,
  },
  // {
  //   src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-aisle-conversation-2.webp`,
  //   alt: 'LOCATOR team members talking with a visitor in the GITEX GLOBAL exhibition aisle',
  //   width: 5712,
  //   height: 4284,
  // },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-app-demo-on-video-wall.webp`,
    alt: 'LOCATOR team member speaking with visitors in front of the LOCATOR app shown on the stand’s video wall',
    width: 3024,
    height: 4032,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitors-at-screen.webp`,
    alt: 'LOCATOR team member with two visitors in front of the LOCATOR stand screen',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-meeting-with-fleet-map-on-screen.webp`,
    alt: 'LOCATOR team member in a seated meeting with a visitor, with a live fleet map on the screen behind them',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-seated-meeting-at-stand-1.webp`,
    alt: 'LOCATOR team member in a seated meeting with a visitor at the LOCATOR stand',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-seated-meeting-at-stand-2.webp`,
    alt: 'LOCATOR team member talking with a visitor at a table at the LOCATOR stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-meeting-beside-qr-code.webp`,
    alt: 'LOCATOR team member meeting a visitor at a table beside a screen with a QR code to scan',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-meeting-with-visitor-at-table.webp`,
    alt: 'LOCATOR team member explaining the platform to a visitor at a table, with a laptop and brochure in front of them',
    width: 5358,
    height: 4019,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitors-photo.webp`,
    alt: 'LOCATOR team member posing with two visitors in the GITEX GLOBAL exhibition hall',
    width: 5261,
    height: 3946,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-phone-app-demo.webp`,
    alt: 'LOCATOR team member showing the LOCATOR app on a phone to two visitors',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-discussion-with-visitors.webp`,
    alt: 'LOCATOR team member in discussion with visitors in the exhibition hall',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-visitor-conversation-portrait.webp`,
    alt: 'LOCATOR team member listening to a visitor at the LOCATOR stand',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-aisle-conversation-3.webp`,
    alt: 'LOCATOR team members talking with a visitor in a busy GITEX GLOBAL aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitor-portrait.webp`,
    alt: 'LOCATOR team member standing with a visitor in the exhibition hall',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-hall-conversation-with-visitors.webp`,
    alt: 'LOCATOR team member chatting with two visitors in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-phone-demo-at-table.webp`,
    alt: 'Visitors looking at the LOCATOR app on their phones during a seated meeting at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitor-group-photo.webp`,
    alt: 'LOCATOR team members posing with a visitor in the GITEX GLOBAL exhibition hall',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-explaining-solutions-to-visitors.webp`,
    alt: 'LOCATOR team member explaining LOCATOR solutions to two visitors at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-seated-discussion-with-visitor.webp`,
    alt: 'LOCATOR team members in a seated discussion with a visitor at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-tracking-devices-on-table.webp`,
    alt: 'LOCATOR team members showing GPS tracking devices to visitors around a stand table',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-handshake-with-visitor.webp`,
    alt: 'LOCATOR team member shaking hands with a visitor in the exhibition hall',
    width: 5058,
    height: 3794,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-laptop-walkthrough-with-visitors.webp`,
    alt: 'LOCATOR team member walking visitors through the platform on a laptop',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-at-stand-entrance.webp`,
    alt: 'The LOCATOR team standing together at the entrance to the LOCATOR stand',
    width: 3954,
    height: 4942,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-in-aisle.webp`,
    alt: 'LOCATOR team members talking with a visitor in a GITEX GLOBAL aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-laptop-demo-with-devices.webp`,
    alt: 'LOCATOR team member giving a laptop demo to a visitor, with GPS tracking devices on the table',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-guest-photo.webp`,
    alt: 'Two LOCATOR team members posing with a guest in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-visitors-checking-phones.webp`,
    alt: 'LOCATOR team member with visitors checking details on their phones at the stand',
    width: 3024,
    height: 4032,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-explaining-to-visitor-in-hall.webp`,
    alt: 'LOCATOR team member explaining LOCATOR’s services to a visitor in the exhibition hall',
    width: 3024,
    height: 4032,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-visitor-reading-brochure.webp`,
    alt: 'Visitor reading a LOCATOR brochure while a team member walks him through it',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-demo-table-with-devices.webp`,
    alt: 'LOCATOR team member presenting GPS tracking devices to visitors at a demo table',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-talking-with-visitors-at-stand.webp`,
    alt: 'LOCATOR team members talking with visitors in front of the stand’s order-to-delivery screen',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-tablet-demo-in-hall.webp`,
    alt: 'LOCATOR team member showing a demo on a tablet to a visitor in the exhibition hall',
    width: 3024,
    height: 4032,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-live-tracking-screen-conversation.webp`,
    alt: 'LOCATOR team members talking with a visitor beside a screen showing live customer tracking',
    width: 4284,
    height: 5712,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-group-conversation-in-aisle.webp`,
    alt: 'LOCATOR team members talking with a group of visitors in a GITEX GLOBAL aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-group-photo-at-stand.webp`,
    alt: 'LOCATOR team members posing for a photo beside the LOCATOR stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-route-planning-screen-demo.webp`,
    alt: 'Visitors talking with the LOCATOR team in front of a screen showing route planning and deliveries',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-handshake-at-stand.webp`,
    alt: 'LOCATOR team members greeting and shaking hands with visitors at the stand',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-phone-demo-for-visitors.webp`,
    alt: 'LOCATOR team member showing details on his phone to visitors in the exhibition aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-group-discussion-with-visitors.webp`,
    alt: 'LOCATOR team members in a lively discussion with visitors in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-visitors-with-locator-bags.webp`,
    alt: 'LOCATOR team members posing with visitors holding LOCATOR gift bags in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-locator-gift-bag-handover.webp`,
    alt: 'LOCATOR team member handing a LOCATOR gift bag to a visitor beside the stand counter',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-locator-counter-conversations.webp`,
    alt: 'LOCATOR team members talking with visitors beside the LOCATOR reception counter',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-member-with-visitor-photo.webp`,
    alt: 'LOCATOR team member posing with a visitor in the GITEX GLOBAL exhibition hall',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-aisle-discussion-with-visitors.webp`,
    alt: 'LOCATOR team members in discussion with visitors in a busy exhibition aisle',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-smart-city-model-at-stand.webp`,
    alt: 'LOCATOR team member talking with a visitor beside a smart city model at the stand',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitor-portrait-photo.webp`,
    alt: 'Two LOCATOR team members posing with a visitor in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-and-visitor-group-photo.webp`,
    alt: 'LOCATOR team members posing for a photo with a visitor in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-visitors-group-photo.webp`,
    alt: 'LOCATOR team member posing with a group of visitors in the GITEX GLOBAL exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-and-visitors-smiling.webp`,
    alt: 'LOCATOR team member smiling with two visitors in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-with-visitor-in-hall.webp`,
    alt: 'Two LOCATOR team members posing with a visitor in a GITEX GLOBAL aisle',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-group-photo-3.webp`,
    alt: 'LOCATOR team members posing together for a group photo in the exhibition hall',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-full-team-photo.webp`,
    alt: 'The full LOCATOR team at GITEX GLOBAL 2026, gathered for a group photo in the exhibition hall',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-gift-bag-photo-with-visitor.webp`,
    alt: 'LOCATOR team members presenting a LOCATOR gift bag to a visitor',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-full-team-photo-close.webp`,
    alt: 'Close-up group photo of the LOCATOR team at GITEX GLOBAL 2026',
    width: 3588,
    height: 2392,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-seated-at-stand.webp`,
    alt: 'LOCATOR team members seated around a table at the LOCATOR stand',
    width: 3024,
    height: 4032,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-members-photo.webp`,
    alt: 'Two LOCATOR team members posing together in the exhibition hall',
    width: 4032,
    height: 3024,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-three-team-members-photo.webp`,
    alt: 'Three LOCATOR team members smiling for a photo at GITEX GLOBAL 2026',
    width: 5712,
    height: 4284,
  },
  {
    src: `${GITEX_2026_GALLERY_ASSETS}/locator-gitex-global-2026-team-seated-meeting.webp`,
    alt: 'Two LOCATOR team members seated at a table in the exhibition hall',
    width: 4032,
    height: 3024,
  },
]
