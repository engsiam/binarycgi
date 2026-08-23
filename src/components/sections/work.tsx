import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { Project } from '~/lib/types'
import { cn } from '~/lib/utils'
import { Section } from '~/components/ui/section'
import { SectionHeading } from '~/components/ui/section-heading'
import { Container } from '~/components/ui/container'
import { Badge } from '~/components/ui/badge'
import { buttonVariants } from '~/components/ui/button'
import { StaggerGroup, StaggerItem } from '~/components/motion/reveal'

export function Work({ projects }: { projects: Project[] }) {
  return (
    <Section id="work" className="scroll-mt-20 bg-ink-900/40">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected work"
            title={
              <>
                Proof, not{' '}
                <span className="text-accent-400">promises</span>
              </>
            }
            description="A few recent engagements — every one shipped on time and moved a number that mattered."
          />
          <StaggerGroup className="shrink-0">
            <StaggerItem>
              <Link to="/contact" className={buttonVariants({ variant: 'secondary' })}>
                Your project here
                <ArrowUpRight className="size-4" />
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: (i % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(i % 2 === 1 && 'lg:translate-y-16')}
            >
              <Link to="/work/$slug" params={{ slug: project.slug }} className="group block">
                <ProjectCard project={project} />
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-ink-700 bg-ink-900 transition-colors duration-500 hover:border-accent-400/30">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10]">
        <motion.img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className={cn('absolute inset-0 bg-gradient-to-t opacity-90', project.gradient)} />
        <div className="absolute top-5 left-5 flex gap-2">
          <Badge variant="solid">{project.category}</Badge>
        </div>
        <span className="absolute right-5 bottom-4 font-display text-sm text-zinc-300/80">
          {project.year}
        </span>
      </div>

      <div className="flex flex-col gap-4 p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 font-display text-xs tracking-wider text-zinc-500 uppercase">
              {project.client}
            </p>
            <h3 className="font-display text-2xl font-semibold text-white transition-colors group-hover:text-accent-300">
              {project.title}
            </h3>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ink-600 text-zinc-400 transition-all duration-300 group-hover:border-accent-400 group-hover:bg-accent-400 group-hover:text-ink-950">
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
        <p className="text-[15px] leading-relaxed text-zinc-400">{project.summary}</p>
        <ul className="flex flex-wrap gap-2 pt-1">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="muted" size="sm">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
