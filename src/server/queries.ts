import { createServerFn } from '@tanstack/react-start'
import { prisma } from './db'
import { parseList } from '~/lib/utils'
import { contactSchema } from '~/lib/schemas'
import type { Plan, Project, Service, Testimonial } from '~/lib/types'

const toService = (s: {
  id: number
  slug: string
  title: string
  tagline: string
  description: string
  icon: string
  features: string
  order: number
}): Service => ({ ...s, features: parseList(s.features) })

const toProject = (p: {
  id: number
  slug: string
  title: string
  category: string
  summary: string
  description: string
  image: string
  gradient: string
  tags: string
  year: number
  client: string
  featured: boolean
}): Project => ({ ...p, tags: parseList(p.tags) })

const toPlan = (p: {
  id: number
  name: string
  priceLabel: string
  period: string
  tagline: string
  features: string
  highlighted: boolean
  order: number
}): Plan => ({ ...p, features: parseList(p.features) })

export const getServices = createServerFn().handler(async () => {
  const rows = await prisma.service.findMany({ orderBy: { order: 'asc' } })
  return rows.map(toService)
})

export const getProjects = createServerFn().handler(async () => {
  const rows = await prisma.project.findMany({ orderBy: { year: 'desc' } })
  return rows.map(toProject)
})

export const getProjectBySlug = createServerFn({ method: 'POST' })
  .validator((slug: string) => slug)
  .handler(async ({ data }) => {
    const row = await prisma.project.findUnique({ where: { slug: data } })
    return row ? toProject(row) : null
  })

export const getTestimonials = createServerFn().handler(async () => {
  const rows = await prisma.testimonial.findMany()
  return rows satisfies Testimonial[]
})

export const getPlans = createServerFn().handler(async () => {
  const rows = await prisma.plan.findMany({ orderBy: { order: 'asc' } })
  return rows.map(toPlan)
})

export const submitContact = createServerFn({ method: 'POST' })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    await prisma.contactMessage.create({ data })
    return { ok: true as const }
  })
