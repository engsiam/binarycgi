export const SITE = {
  name: 'BinaryCGI',
  domain: 'binarycgi.studio',
  email: 'hello@binarycgi.studio',
  locations: 'Dhaka · Remote worldwide',
  tagline:
    'A digital agency crafting brands, websites and products that move the metrics that matter.',
} as const

export interface NavLink {
  label: string
  hash: string
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Services', hash: 'services' },
  { label: 'Work', hash: 'work' },
  { label: 'Process', hash: 'process' },
  { label: 'Pricing', hash: 'pricing' },
]

export interface FooterLink {
  label: string
  to: string
  hash?: string
}

export const FOOTER_COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Studio',
    links: [
      { label: 'Services', to: '/', hash: 'services' },
      { label: 'Work', to: '/', hash: 'work' },
      { label: 'Process', to: '/', hash: 'process' },
      { label: 'Pricing', to: '/', hash: 'pricing' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact', to: '/contact' },
      { label: 'Careers', to: '/contact' },
      { label: 'Home', to: '/' },
    ],
  },
]

export const HERO_HEADLINE = ['Digital', 'experiences', 'that', 'move'] as const

export const CLIENTS = [
  'Nova Financial',
  'Atlas Voyages',
  'Pulse Health',
  'Forge Hardware',
  'Meridian Labs',
  'Kite & Co',
  'Orbital',
  'Northwind',
] as const

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We dig into your business model, users and data before touching pixels. A sharp brief is half the product.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Weekly design sprints with working prototypes — you click it, feel it and steer it long before build.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Type-safe React with Prisma under the hood. Preview deploys from day one, so progress is never abstract.',
  },
  {
    number: '04',
    title: 'Launch & grow',
    description:
      'We ship, measure and iterate. Post-launch analytics reviews keep the product compounding after go-live.',
  },
]

export interface Stat {
  value: number
  suffix: string
  label: string
}

export const STATS: Stat[] = [
  { value: 120, suffix: '+', label: 'Projects shipped' },
  { value: 14, suffix: '', label: 'Industry awards' },
  { value: 98, suffix: '%', label: 'Client retention' },
  { value: 8, suffix: 'yrs', label: 'Average partnership' },
]

export const BUDGET_OPTIONS = [
  { value: '', label: 'Select a range (optional)' },
  { value: 'under-5k', label: 'Under $5k' },
  { value: '5k-15k', label: '$5k – $15k' },
  { value: '15k-50k', label: '$15k – $50k' },
  { value: '50k-plus', label: '$50k+' },
] as const

export const CONTACT_FORM_INITIAL = {
  name: '',
  email: '',
  budget: '',
  message: '',
} as const

export const SOCIALS = [
  { label: 'X (Twitter)', icon: 'x', href: 'https://x.com' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com' },
] as const

export type SocialIconName = (typeof SOCIALS)[number]['icon']
