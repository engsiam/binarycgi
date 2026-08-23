import { createServerFn } from '@tanstack/react-start'
import { PLANS } from '~/data/plans'
import { PROJECTS } from '~/data/projects'
import { SERVICES } from '~/data/services'
import { TESTIMONIALS } from '~/data/testimonials'

export const getServices = createServerFn().handler(async () => SERVICES)

export const getProjects = createServerFn().handler(async () =>
  [...PROJECTS].sort((a, b) => b.year - a.year),
)

export const getProjectBySlug = createServerFn({ method: 'POST' })
  .validator((slug: string) => slug)
  .handler(async ({ data }) => PROJECTS.find((p) => p.slug === data) ?? null)

export const getTestimonials = createServerFn().handler(async () => TESTIMONIALS)

export const getPlans = createServerFn().handler(async () =>
  [...PLANS].sort((a, b) => a.order - b.order),
)

/**
 * Static-mode contact handler: validates and acknowledges the submission.
 *
 * To persist messages in production, swap this handler for your email or
 * database provider (Resend, Postgres via Drizzle/Prisma, etc.) — the
 * client-side store contract stays identical.
 */
export const submitContact = createServerFn({ method: 'POST' })
  .validator((data: { name: string; email: string; budget?: string; message: string }) => data)
  .handler(async ({ data }) => {
    console.info('New contact submission:', JSON.stringify(data))
    return { ok: true as const }
  })
