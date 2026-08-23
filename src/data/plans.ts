import type { Plan } from '~/lib/types'

export const PLANS: Plan[] = [
  {
    id: 1,
    name: 'Launch',
    priceLabel: '$4k',
    period: '/ project',
    tagline: 'For early-stage teams that need a sharp presence fast.',
    features: [
      '5-section marketing site',
      'Custom design + Framer Motion',
      'CMS-ready build',
      '2 revision rounds',
      '2-week delivery',
    ],
    highlighted: false,
    order: 1,
  },
  {
    id: 2,
    name: 'Growth',
    priceLabel: '$9k',
    period: '/ project',
    tagline: 'Full-stack product or site work for scaling companies.',
    features: [
      'Up to 15 pages / views',
      'Full-stack TanStack Start app',
      'API + database layer',
      'Animation & interaction system',
      'Analytics & SEO setup',
      '30-day post-launch support',
    ],
    highlighted: true,
    order: 2,
  },
  {
    id: 3,
    name: 'Partner',
    priceLabel: '$12k',
    period: '/ month',
    tagline: 'An embedded product team, on tap.',
    features: [
      'Dedicated squad (design + eng)',
      'Unlimited requests, prioritized queue',
      'Weekly shipping cadence',
      'Quarterly strategy reviews',
      'Slack access, same-day replies',
    ],
    highlighted: false,
    order: 3,
  },
]
