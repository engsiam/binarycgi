import type { Project } from '~/lib/types'

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: 'nova-fintech-platform',
    title: 'Nova — Fintech Platform',
    category: 'Web App',
    summary: 'A dashboard redesign that lifted activation by 38%.',
    description:
      'Nova came to us with a powerful engine and a confusing cockpit. We rebuilt the entire product surface around three core jobs-to-be-done, introduced a real-time data viz system, and cut time-to-first-action from 9 minutes to under 2.',
    image: '/images/projects/nova.svg',
    gradient: 'from-emerald-500/20 via-lime-400/10 to-transparent',
    tags: ['Product Design', 'React', 'Data Viz', 'Design System'],
    year: 2025,
    client: 'Nova Financial',
    featured: true,
  },
  {
    id: 2,
    slug: 'atlas-travel-rebrand',
    title: 'Atlas — Travel Rebrand',
    category: 'Branding',
    summary: 'A heritage travel brand, repositioned for a new generation.',
    description:
      'We repositioned Atlas from a legacy operator to a modern exploration brand — new identity, editorial art direction, and a content platform that tripled organic traffic within two quarters.',
    image: '/images/projects/atlas.svg',
    gradient: 'from-sky-500/20 via-cyan-400/10 to-transparent',
    tags: ['Identity', 'Art Direction', 'Webflow', 'SEO'],
    year: 2025,
    client: 'Atlas Voyages',
    featured: true,
  },
  {
    id: 3,
    slug: 'pulse-health-app',
    title: 'Pulse — Health App',
    category: 'Mobile',
    summary: 'Habit-forming health tracking with delightful motion.',
    description:
      'Pulse needed to feel less like a medical form and more like a companion. We designed a warm visual language, gesture-first flows and a motion system that celebrates every streak.',
    image: '/images/projects/pulse.svg',
    gradient: 'from-rose-500/20 via-orange-400/10 to-transparent',
    tags: ['Mobile UX', 'Framer Motion', 'Illustration'],
    year: 2024,
    client: 'Pulse Health',
    featured: true,
  },
  {
    id: 4,
    slug: 'forge-commerce',
    title: 'Forge — Headless Commerce',
    category: 'E-Commerce',
    summary: 'Sub-second storefront for a DTC hardware brand.',
    description:
      'We migrated Forge from a bloated monolith to a headless stack. Result: 0.8s LCP, +24% conversion, and a merchandising team that finally ships campaigns same-day.',
    image: '/images/projects/forge.svg',
    gradient: 'from-violet-500/20 via-fuchsia-400/10 to-transparent',
    tags: ['Headless', 'Shopify', 'Next.js', 'CRO'],
    year: 2024,
    client: 'Forge Hardware',
    featured: true,
  },
]
