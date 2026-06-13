import { CustomCursor } from '@/components/custom-cursor'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { HowItWorks } from '@/components/landing/how-it-works'
import { Pricing } from '@/components/landing/pricing-section'
import { Testimonials } from '@/components/landing/testimonials'
import { Faq } from '@/components/landing/faq'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Lingo',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web, Android',
  description:
    'AI-powered real-time Bluetooth translation app. Translate any language instantly through your earbuds.',
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '0',
    highPrice: '19.99',
    priceCurrency: 'USD',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '1280',
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CustomCursor />
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
