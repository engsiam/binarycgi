import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import type { Plan } from '~/lib/types'
import { cn } from '~/lib/utils'
import { Section } from '~/components/ui/section'
import { SectionHeading } from '~/components/ui/section-heading'
import { Container } from '~/components/ui/container'
import { Badge } from '~/components/ui/badge'
import { Link } from '@tanstack/react-router'
import { buttonVariants } from '~/components/ui/button'
import { StaggerGroup, StaggerItem } from '~/components/motion/reveal'

export function Pricing({ plans }: { plans: Plan[] }) {
  return (
    <Section id="pricing" className="scroll-mt-20 bg-ink-900/40">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Simple scopes,{' '}
              <span className="text-accent-400">senior rates</span>
            </>
          }
          description="Fixed-price projects or a monthly squad. No hourly billing games, ever."
        />

        <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-3" amount={0.15}>
          {plans.map((plan) => (
            <StaggerItem key={plan.id} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className={cn(
                  'relative flex h-full flex-col rounded-3xl border p-8',
                  plan.highlighted
                    ? 'border-accent-400/50 bg-gradient-to-b from-accent-400/[0.08] to-transparent shadow-[0_0_60px_-18px_rgb(200_249_74/0.25)]'
                    : 'border-ink-700 bg-ink-900',
                )}
              >
                {plan.highlighted ? (
                  <Badge variant="solid" size="sm" className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Sparkles className="size-3" />
                    Most popular
                  </Badge>
                ) : null}

                <h3 className="font-display text-lg font-semibold text-white">
                  {plan.name}
                </h3>
                <p className="mt-1.5 min-h-10 text-sm leading-relaxed text-zinc-500">
                  {plan.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-semibold tracking-tight text-white">
                    {plan.priceLabel}
                  </span>
                  <span className="text-sm text-zinc-500">{plan.period}</span>
                </div>

                <ul className="mt-7 flex flex-1 flex-col gap-3 border-t border-ink-700 pt-7">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span
                        className={cn(
                          'mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full',
                          plan.highlighted
                            ? 'bg-accent-400 text-ink-950'
                            : 'bg-white/10 text-zinc-300',
                        )}
                      >
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={cn(
                    buttonVariants({
                      variant: plan.highlighted ? 'primary' : 'secondary',
                    }),
                    'mt-8 w-full',
                  )}
                >
                  Get started
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-10 text-center text-sm text-zinc-600">
          All plans include weekly demos, preview deploys and a happiness guarantee.
        </p>
      </Container>
    </Section>
  )
}
