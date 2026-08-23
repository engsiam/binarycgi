import type { ReactNode } from 'react'
import { cn } from '~/lib/utils'

interface MarqueeProps {
  children: ReactNode
  className?: string
  reverse?: boolean
  speedSeconds?: number
}

export function Marquee({ children, className, reverse, speedSeconds = 40 }: MarqueeProps) {
  return (
    <div className={cn('mask-fade-x overflow-hidden', className)}>
      <div
        className="flex w-max items-center gap-16 pr-16"
        style={{
          animation: `marquee ${speedSeconds}s linear infinite${reverse ? ' reverse' : ''}`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}
