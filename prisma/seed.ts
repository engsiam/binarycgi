import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import path from 'node:path'
import { PrismaClient } from '../src/server/generated/prisma/client'

const adapter = new PrismaBetterSqlite3({
  url: `file:${path.resolve('prisma', 'dev.db').replace(/\\/g, '/')}`,
})

const prisma = new PrismaClient({ adapter })

const services = [
  {
    slug: 'brand-identity',
    title: 'Brand Identity',
    tagline: 'Brands that stick',
    description:
      'Strategy-led identity systems — naming, logo, voice and guidelines that make your company unforgettable.',
    icon: 'Sparkles',
    features: JSON.stringify([
      'Brand strategy & positioning',
      'Logo & visual identity system',
      'Voice, tone & messaging',
      'Brand guidelines playbook',
    ]),
    order: 1,
  },
  {
    slug: 'web-design',
    title: 'Web Design',
    tagline: 'Interfaces with taste',
    description:
      'Award-calibre marketing sites designed in Figma and shipped pixel-perfect — conversion baked into every section.',
    icon: 'Palette',
    features: JSON.stringify([
      'UX research & wireframes',
      'High-fidelity UI design',
      'Design systems & tokens',
      'Motion & interaction specs',
    ]),
    order: 2,
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    tagline: 'Fast by default',
    description:
      'Type-safe, full-stack builds on React and TanStack Start — 95+ Lighthouse scores are the baseline, not the goal.',
    icon: 'Code2',
    features: JSON.stringify([
      'React / TanStack Start apps',
      'Headless CMS integration',
      'API design & Prisma ORM',
      'Performance budgets enforced',
    ]),
    order: 3,
  },
  {
    slug: 'motion-animation',
    title: 'Motion & Animation',
    tagline: 'Movement with meaning',
    description:
      'Framer Motion choreography, scroll storytelling and micro-interactions that guide attention without gimmicks.',
    icon: 'Zap',
    features: JSON.stringify([
      'Scroll-driven storytelling',
      'Micro-interaction design',
      'Lottie / Rive assets',
      '60fps performance tuning',
    ]),
    order: 4,
  },
]

const projects = [
  {
    slug: 'nova-fintech-platform',
    title: 'Nova — Fintech Platform',
    category: 'Web App',
    summary: 'A dashboard redesign that lifted activation by 38%.',
    description:
      'Nova came to us with a powerful engine and a confusing cockpit. We rebuilt the entire product surface around three core jobs-to-be-done, introduced a real-time data viz system, and cut time-to-first-action from 9 minutes to under 2.',
    image: '/images/projects/nova.svg',
    gradient: 'from-emerald-500/20 via-lime-400/10 to-transparent',
    tags: JSON.stringify(['Product Design', 'React', 'Data Viz', 'Design System']),
    year: 2025,
    client: 'Nova Financial',
    featured: true,
  },
  {
    slug: 'atlas-travel-rebrand',
    title: 'Atlas — Travel Rebrand',
    category: 'Branding',
    summary: 'A heritage travel brand, repositioned for a new generation.',
    description:
      'We repositioned Atlas from a legacy operator to a modern exploration brand — new identity, editorial art direction, and a content platform that tripled organic traffic within two quarters.',
    image: '/images/projects/atlas.svg',
    gradient: 'from-sky-500/20 via-cyan-400/10 to-transparent',
    tags: JSON.stringify(['Identity', 'Art Direction', 'Webflow', 'SEO']),
    year: 2025,
    client: 'Atlas Voyages',
    featured: true,
  },
  {
    slug: 'pulse-health-app',
    title: 'Pulse — Health App',
    category: 'Mobile',
    summary: 'Habit-forming health tracking with delightful motion.',
    description:
      'Pulse needed to feel less like a medical form and more like a companion. We designed a warm visual language, gesture-first flows and a motion system that celebrates every streak.',
    image: '/images/projects/pulse.svg',
    gradient: 'from-rose-500/20 via-orange-400/10 to-transparent',
    tags: JSON.stringify(['Mobile UX', 'Framer Motion', 'Illustration']),
    year: 2024,
    client: 'Pulse Health',
    featured: true,
  },
  {
    slug: 'forge-commerce',
    title: 'Forge — Headless Commerce',
    category: 'E-Commerce',
    summary: 'Sub-second storefront for a DTC hardware brand.',
    description:
      'We migrated Forge from a bloated monolith to a headless stack. Result: 0.8s LCP, +24% conversion, and a merchandising team that finally ships campaigns same-day.',
    image: '/images/projects/forge.svg',
    gradient: 'from-violet-500/20 via-fuchsia-400/10 to-transparent',
    tags: JSON.stringify(['Headless', 'Shopify', 'Next.js', 'CRO']),
    year: 2024,
    client: 'Forge Hardware',
    featured: true,
  },
]

const testimonials = [
  {
    quote:
      'BinaryCGI didn\'t just redesign our site — they redesigned how we talk about ourselves. Pipeline doubled in six months.',
    author: 'Maya Chen',
    role: 'VP Marketing',
    company: 'Nova Financial',
    initials: 'MC',
  },
  {
    quote:
      'The most senior team we\'ve worked with, at any price point. Every sprint ended with something shippable.',
    author: 'Jonas Weber',
    role: 'Founder',
    company: 'Forge Hardware',
    initials: 'JW',
  },
  {
    quote:
      'They treat motion as a product feature, not decoration. Our activation rate tells the story.',
    author: 'Priya Nair',
    role: 'Head of Product',
    company: 'Pulse Health',
    initials: 'PN',
  },
]

const plans = [
  {
    name: 'Launch',
    priceLabel: '$4k',
    period: '/ project',
    tagline: 'For early-stage teams that need a sharp presence fast.',
    features: JSON.stringify([
      '5-section marketing site',
      'Custom design + Framer Motion',
      'CMS-ready build',
      '2 revision rounds',
      '2-week delivery',
    ]),
    highlighted: false,
    order: 1,
  },
  {
    name: 'Growth',
    priceLabel: '$9k',
    period: '/ project',
    tagline: 'Full-stack product or site work for scaling companies.',
    features: JSON.stringify([
      'Up to 15 pages / views',
      'Full-stack TanStack Start app',
      'Prisma + database layer',
      'Animation & interaction system',
      'Analytics & SEO setup',
      '30-day post-launch support',
    ]),
    highlighted: true,
    order: 2,
  },
  {
    name: 'Partner',
    priceLabel: '$12k',
    period: '/ month',
    tagline: 'An embedded product team, on tap.',
    features: JSON.stringify([
      'Dedicated squad (design + eng)',
      'Unlimited requests, prioritized queue',
      'Weekly shipping cadence',
      'Quarterly strategy reviews',
      'Slack access, same-day replies',
    ]),
    highlighted: false,
    order: 3,
  },
]

async function main() {
  await Promise.all([
    prisma.service.deleteMany(),
    prisma.project.deleteMany(),
    prisma.testimonial.deleteMany(),
    prisma.plan.deleteMany(),
  ])

  await prisma.service.createMany({ data: services })
  await prisma.project.createMany({ data: projects })
  await prisma.testimonial.createMany({ data: testimonials })
  await prisma.plan.createMany({ data: plans })

  console.log('Seeded:', {
    services: services.length,
    projects: projects.length,
    testimonials: testimonials.length,
    plans: plans.length,
  })
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
