import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Container } from '~/components/ui/container'
import { buttonVariants } from '~/components/ui/button'
import { Reveal } from '~/components/motion/reveal'
import { Counter } from '~/components/motion/counter'
import { STATS } from '~/lib/constants'

export function StatsCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400/[0.06] blur-[120px]"
      />

      <Container className="relative">
        <Reveal>
          <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-2 border-l border-transparent text-center first:border-l-0 lg:border-l lg:first:border-l-0 [&:nth-child(3)]:lg:border-l"
              >
                <dd className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="text-sm tracking-wide text-zinc-500">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-24 max-w-3xl rounded-[2rem] border border-accent-400/25 bg-gradient-to-b from-accent-400/[0.07] to-transparent p-10 text-center sm:p-14">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-5xl">
              Got a project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
              Tell us where you want to go. We'll reply within one business day
              with a plan to get there.
            </p>
            <Link to="/contact" className={buttonVariants({ size: 'lg' }) + ' mt-8'}>
              Start a project
              <ArrowUpRight className="size-5" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
