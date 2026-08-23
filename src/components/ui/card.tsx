import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '~/lib/utils'

const cardVariants = cva(
  'relative rounded-3xl border border-ink-700 bg-ink-900 transition-colors duration-300',
  {
    variants: {
      interactive: {
        true: 'group hover:border-accent-400/30 hover:bg-ink-850 cursor-pointer',
        false: '',
      },
      glow: {
        true: 'before:absolute before:inset-0 before:rounded-3xl before:bg-gradient-to-b before:from-accent-400/[0.06] before:to-transparent before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100',
        false: '',
      },
    },
    defaultVariants: { interactive: false, glow: false },
  },
)

export function Card({
  className,
  interactive,
  glow,
  ...props
}: HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>) {
  return <div className={cn(cardVariants({ interactive, glow }), className)} {...props} />
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-2 p-7 pb-4', className)} {...props} />
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('font-display text-xl font-semibold text-white', className)}
      {...props}
    />
  )
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm leading-relaxed text-zinc-400', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('p-7 pt-2', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center gap-3 p-7 pt-2', className)} {...props} />
}
