import type { ReactNode } from 'react'
import { cn } from '~/lib/utils'
import { Badge } from '~/components/ui/badge'
import { Reveal } from '~/components/motion/reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-4',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
      <Reveal>
        <Badge>
          <span className="size-1.5 rounded-full bg-accent-400" />
          {eyebrow}
        </Badge>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p className="text-base leading-relaxed text-pretty text-zinc-400 sm:text-lg">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
