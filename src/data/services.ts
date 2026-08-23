import type { Service } from '~/lib/types'

export const SERVICES: Service[] = [
  {
    id: 1,
    slug: 'brand-identity',
    title: 'Brand Identity',
    tagline: 'Brands that stick',
    description:
      'Strategy-led identity systems — naming, logo, voice and guidelines that make your company unforgettable.',
    icon: 'Sparkles',
    features: [
      'Brand strategy & positioning',
      'Logo & visual identity system',
      'Voice, tone & messaging',
      'Brand guidelines playbook',
    ],
    order: 1,
  },
  {
    id: 2,
    slug: 'web-design',
    title: 'Web Design',
    tagline: 'Interfaces with taste',
    description:
      'Award-calibre marketing sites designed in Figma and shipped pixel-perfect — conversion baked into every section.',
    icon: 'Palette',
    features: [
      'UX research & wireframes',
      'High-fidelity UI design',
      'Design systems & tokens',
      'Motion & interaction specs',
    ],
    order: 2,
  },
  {
    id: 3,
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'Fast by default',
    description:
      'Type-safe, full-stack builds on React and TanStack Start — 95+ Lighthouse scores are the baseline, not the goal.',
    icon: 'Code2',
    features: [
      'React / TanStack Start apps',
      'Headless CMS integration',
      'API design & integrations',
      'Performance budgets enforced',
    ],
    order: 3,
  },
  {
    id: 4,
    slug: 'motion-animation',
    title: 'Motion & Animation',
    tagline: 'Movement with meaning',
    description:
      'Framer Motion choreography, scroll storytelling and micro-interactions that guide attention without gimmicks.',
    icon: 'Zap',
    features: [
      'Scroll-driven storytelling',
      'Micro-interaction design',
      'Lottie / Rive assets',
      '60fps performance tuning',
    ],
    order: 4,
  },
]
