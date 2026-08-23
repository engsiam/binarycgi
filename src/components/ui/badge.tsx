import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '~/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-display text-xs font-medium tracking-wide',
  {
    variants: {
      variant: {
        default: 'border border-accent-400/25 bg-accent-400/10 text-accent-300',
        muted: 'border border-ink-600 bg-white/[0.03] text-zinc-400',
        solid: 'bg-accent-400 text-ink-950',
      },
      size: {
        sm: 'px-2.5 py-0.5',
        md: 'px-3.5 py-1.5',
      },
    },
    defaultVariants: { variant: 'default', size: 'md' },
  },
)

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
}
