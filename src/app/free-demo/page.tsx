import type { Metadata } from 'next'
import DemoHero from '@/components/demo/DemoHero'
import DemoSteps from '@/components/demo/DemoSteps'
import DemoBooking from '@/components/demo/DemoBooking'
import Footer from '@/components/layouts/Footer'
import { sendGitexDemoEmail } from '@/app/actions/send-gitex-demo-email'

// GITEX GLOBAL 2026 QR-code page: the same page as /get-a-free-demo, but the
// form sends through its own action (subject "GITEX GLOBAL 2026 Demo Request").
// Not linked from the site navigation, left out of the sitemap and kept out of
// search results so it does not compete with /get-a-free-demo.
export const metadata: Metadata = {
  title: 'Get a Free Demo — Fleet Telematics & GPS Tracking UAE',
  description:
    'Book a free, personalized demo of LOCATOR fleet telematics, GPS tracking, video telematics, and IoT solutions. Pick a date and time that works for you — no obligation.',
  alternates: { canonical: '/free-demo' },
  robots: { index: false, follow: true },
}

export default function FreeDemoPage() {
  return (
    <main style={{ background: '#ffffff', minHeight: '100vh' }}>
      <DemoHero />
      <DemoSteps />
      <DemoBooking action={sendGitexDemoEmail} turnstileAction="gitex_demo" />
      <Footer />
    </main>
  )
}
