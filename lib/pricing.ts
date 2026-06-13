export type TierId = 'free' | 'pro' | 'ultra'

export interface PricingTier {
  id: TierId
  name: string
  price: number
  tagline: string
  highlight?: boolean
  features: string[]
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    tagline: 'Everything you need to get started.',
    features: [
      '1 hour translation / day',
      '20 saved conversations',
      '10 languages',
      'Standard AI quality',
      '100 MB storage',
      'Ads supported',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 9.99,
    tagline: 'For frequent travelers and professionals.',
    highlight: true,
    features: [
      '5 hours translation / day',
      '50 saved conversations',
      'Lecture recording (2 GB)',
      '50+ languages',
      'Priority AI quality',
      'No ads · Pro badge',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra',
    price: 19.99,
    tagline: 'Unlimited power for teams and creators.',
    features: [
      'Unlimited translation',
      'Unlimited conversations',
      'Unlimited lecture recording',
      '100+ languages',
      'Ultra AI quality',
      'Priority support · Ultra badge',
    ],
  },
]
