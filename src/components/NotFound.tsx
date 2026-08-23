import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { buttonVariants } from '~/components/ui/button'

export function NotFound({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-8xl font-bold tracking-tighter text-accent-400 sm:text-9xl">
        404
      </p>
      <div className="max-w-md space-y-2 text-zinc-400">
        {children || <p>The page you are looking for does not exist.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => window.history.back()}
          className={buttonVariants({ variant: 'secondary' })}
        >
          Go back
        </button>
        <Link to="/" className={buttonVariants()}>
          Start over
        </Link>
      </div>
    </div>
  )
}
