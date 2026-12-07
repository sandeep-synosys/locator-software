import type { FaqCategory, FaqItem } from '@/components/service/ServiceFAQ'

/* FAQs for /service/gps-tracker, worded as in the SEO brief. ServiceFAQ also
   builds the page's FAQPage JSON-LD from this list, so the markup always
   matches what visitors see. */

export const GPS_TRACKER_FAQ_CATS: FaqCategory[] = [
  { id: 'all',          label: 'All questions' },
  { id: 'devices',      label: 'Devices' },
  { id: 'installation', label: 'Installation' },
  { id: 'platform',     label: 'Platform & App' },
  { id: 'support',      label: 'Support & Plans' },
]

export const GPS_TRACKER_FAQS: FaqItem[] = [
  {
    cat: 'devices',
    q: 'Where can I buy a GPS tracking device in the UAE?',
    a: 'LOCATOR supplies GPS tracking devices, including Teltonika FMB-series trackers, and installs them for businesses across the UAE. Request a free quote and the team will recommend the right device for your vehicles.',
  },
  {
    cat: 'installation',
    q: 'Do you install GPS trackers at my location?',
    a: 'Yes. LOCATOR’s certified technicians come to your site to install the devices, so you don’t need to bring vehicles to an office. A standard installation takes 30–60 minutes per vehicle.',
  },
  {
    cat: 'installation',
    q: 'How quickly can my vehicles be tracked after installation?',
    a: 'Most clients are tracking in real time within 48 hours of first contacting LOCATOR, once devices are installed and the platform is set up.',
  },
  {
    cat: 'devices',
    q: 'Which GPS tracker is best for my car or fleet?',
    a: 'It depends on the vehicle. The compact FMB920 suits light vehicles, the FMB120 suits general fleet work, and the waterproof IP67 FMB202 suits motorbikes, trailers and refrigerated transport.',
  },
  {
    cat: 'platform',
    q: 'How can I track my car’s location?',
    a: 'With a GPS tracker fitted to the vehicle and the LOCATOR app or web dashboard, you can see the live location, trip history and alerts for each vehicle from your phone or computer.',
  },
  {
    cat: 'support',
    q: 'How much does a GPS tracker cost in the UAE?',
    a: 'Pricing depends on the number of vehicles, the device and the features you need. LOCATOR offers flexible monthly and annual plans with no long-term contract; request a free quote for exact pricing.',
  },
]
