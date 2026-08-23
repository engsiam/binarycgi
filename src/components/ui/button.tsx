import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '~/lib/utils'

export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-display font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-accent-400 text-ink-950 shadow-[0_0_0_0_rgb(200_249_74_/_0.4)] hover:shadow-[0_0_32px_-4px_rgb(200_249_74_/_0.5)] hover:bg-accent-300 active:scale-[0.98]',
        secondary:
          'border border-ink-600 bg-white/[0.03] text-zinc-100 backdrop-blur-sm hover:border-accent-400/50 hover:bg-white/[0.06] active:scale-[0.98]',
        ghost: 'text-zinc-300 hover:bg-white/5 hover:text-white',
        link: 'text-accent-400 underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-[15px]',
        lg: 'h-13 px-8 text-base',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode
}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}
