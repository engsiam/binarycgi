import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Container } from '~/components/ui/container'
import { buttonVariants } from '~/components/ui/button'
import { Badge } from '~/components/ui/badge'
import { HERO_HEADLINE } from '~/lib/constants'
import { cn } from '~/lib/utils'

export function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <motion.div
        aria-hidden
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-[-10%] size-[34rem] rounded-full bg-accent-400/[0.09] blur-[110px]"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, 20, 0], x: [0, -14, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[-20%] left-[-8%] size-[30rem] rounded-full bg-violet-500/[0.08] blur-[110px]"
      />

      <Container className="relative">
        <div className="flex max-w-4xl flex-col items-start gap-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <Badge>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-400" />
              </span>
              Booking new projects for Q3 2026
            </Badge>
          </motion.div>

          <h1 className="font-display text-[13vw] leading-[1.02] font-semibold tracking-tight text-white sm:text-7xl lg:text-[6.5rem]">
            {HERO_HEADLINE.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden pb-1 align-top">
                <motion.span
                  className={cn(
                    'inline-block',
                    word === 'move' &&
                      'text-accent-400 italic',
                  )}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.45 + i * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="max-w-xl text-lg leading-relaxed text-balance text-zinc-400"
          >
            BinaryCGI is a full-stack creative agency. We design brands, build
            products and engineer websites that turn attention into revenue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.05 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link to="/contact" className={buttonVariants({ size: 'lg' })}>
              Start a project
              <ArrowUpRight className="size-5" />
            </Link>
            <Link to="/" hash="work" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              <Play className="size-4 fill-current" />
              See our work
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute right-0 bottom-10 hidden flex-col items-center gap-3 lg:flex"
        >
          <span className="font-display text-xs tracking-widest text-zinc-500 uppercase [writing-mode:vertical-lr]">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="grid size-10 place-items-center rounded-full border border-ink-600 text-zinc-400"
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </motion.div>
      </Container>
    </section>
  )
}
