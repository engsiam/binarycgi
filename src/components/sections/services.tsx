import { ArrowUpRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { Service } from '~/lib/types'
import { Section } from '~/components/ui/section'
import { SectionHeading } from '~/components/ui/section-heading'
import { Container } from '~/components/ui/container'
import { Icon } from '~/components/ui/icon'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '~/components/ui/card'
import { StaggerGroup, StaggerItem, Reveal } from '~/components/motion/reveal'

export function Services({ services }: { services: Service[] }) {
  return (
    <Section id="services" className="scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Full-stack capability,{' '}
              <span className="text-accent-400">senior execution</span>
            </>
          }
          description="One team across strategy, design and engineering — no handoffs, no dilution, no agency tax."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <Card interactive glow className="h-full overflow-hidden">
                <CardHeader>
                  <div className="mb-3 grid size-12 place-items-center rounded-2xl border border-accent-400/20 bg-accent-400/10 text-accent-300 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon name={service.icon} className="size-5" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <p className="font-display text-sm text-accent-400/90">
                    {service.tagline}
                  </p>
                </CardHeader>
                <CardContent className="flex h-full flex-col justify-between gap-6">
                  <CardDescription>{service.description}</CardDescription>
                  <ul className="grid gap-2.5 border-t border-ink-700 pt-5 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[13px] text-zinc-400"
                      >
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="inline-flex w-fit items-center gap-1.5 font-display text-sm text-zinc-300 transition-colors group-hover:text-accent-300"
                  >
                    Discuss this service
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.15} className="mt-10 text-center">
          <p className="text-sm text-zinc-500">
            Need something bespoke?{' '}
            <Link
              to="/contact"
              className="font-display text-accent-400 underline-offset-4 hover:underline"
            >
              Tell us about it →
            </Link>
          </p>
        </Reveal>
      </Container>
    </Section>
  )
}
