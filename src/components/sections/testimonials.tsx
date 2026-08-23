import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import type { Testimonial } from '~/lib/types'
import { Section } from '~/components/ui/section'
import { SectionHeading } from '~/components/ui/section-heading'
import { Container } from '~/components/ui/container'
import {
  Card,
  CardContent,
  CardHeader,
} from '~/components/ui/card'
import { StaggerGroup, StaggerItem } from '~/components/motion/reveal'

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Section id="testimonials" className="scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="Client love"
          title={
            <>
              Don't take{' '}
              <span className="text-accent-400">our word</span> for it
            </>
          }
          description="We keep clients for years, not quarters. Here is why."
        />

        <StaggerGroup
          className="mt-14 grid gap-5 md:grid-cols-3"
          amount={0.15}
        >
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <Card interactive glow className="flex h-full flex-col p-7">
                <CardHeader className="p-0 pb-5">
                  <div className="mb-4 flex items-center justify-between">
                    <Quote className="size-7 text-accent-400/60" />
                    <div className="flex gap-0.5 text-accent-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="text-[15px] leading-relaxed text-zinc-300">
                    “{t.quote}”
                  </blockquote>
                </CardHeader>
                <CardContent className="mt-auto flex items-center gap-3.5 border-t border-ink-700 p-0 pt-5">
                  <motion.span
                    whileHover={{ rotate: -8 }}
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-400/80 to-accent-600/80 font-display text-sm font-bold text-ink-950"
                  >
                    {t.initials}
                  </motion.span>
                  <div>
                    <p className="font-display text-sm font-medium text-white">
                      {t.author}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </Section>
  )
}
