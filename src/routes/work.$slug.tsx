import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProjectBySlug, getProjects } from '~/server/queries'
import { cn } from '~/lib/utils'
import { Container } from '~/components/ui/container'
import { Badge } from '~/components/ui/badge'
import { buttonVariants } from '~/components/ui/button'
import { Reveal } from '~/components/motion/reveal'

export const Route = createFileRoute('/work/$slug')({
  loader: async ({ params }) => {
    const [project, all] = await Promise.all([
      getProjectBySlug({ data: params.slug }),
      getProjects(),
    ])
    if (!project) throw notFound()
    const index = all.findIndex((p) => p.slug === project.slug)
    const next = all[(index + 1) % all.length]
    return { project, next }
  },
  component: ProjectPage,
})

function ProjectPage() {
  const { project, next } = Route.useLoaderData()

  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <Container className="max-w-5xl">
        <Reveal y={16}>
          <Link
            to="/"
            hash="work"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-accent-300"
          >
            <ArrowLeft className="size-4" />
            All work
          </Link>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="solid">{project.category}</Badge>
            <span className="text-sm text-zinc-500">{project.client}</span>
            <span aria-hidden className="size-1 rounded-full bg-zinc-700" />
            <span className="text-sm text-zinc-500">{project.year}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </Reveal>

        <Reveal delay={0.15} blur className="mt-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink-700">
            <div
              aria-hidden
              className={cn('absolute inset-0 bg-gradient-to-br', project.gradient)}
            />
            <img
              src={project.image}
              alt={project.title}
              className="relative aspect-video w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_280px]">
          <Reveal delay={0.1}>
            <h2 className="font-display text-xl font-semibold text-white">The story</h2>
            <p className="mt-4 leading-loose text-zinc-400">{project.description}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="flex flex-col gap-6 rounded-3xl border border-ink-700 bg-ink-900 p-7">
              <div>
                <dt className="text-xs tracking-wider text-zinc-500 uppercase">Client</dt>
                <dd className="mt-1 font-display font-medium text-white">{project.client}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-zinc-500 uppercase">Services</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="muted" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wider text-zinc-500 uppercase">Year</dt>
                <dd className="mt-1 font-display font-medium text-white">{project.year}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-20 flex items-center justify-between gap-6 rounded-3xl border border-ink-700 bg-ink-900/60 p-8 sm:p-10">
            <div>
              <p className="text-sm tracking-wider text-zinc-500 uppercase">Next project</p>
              <p className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                {next.title}
              </p>
            </div>
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className={buttonVariants({ size: 'icon' }) + ' size-13 shrink-0'}
              aria-label={`Next project: ${next.title}`}
            >
              <ArrowRight className="size-5" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </article>
  )
}
