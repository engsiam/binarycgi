import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { SVGProps } from 'react'
import { Container } from '~/components/ui/container'
import { FOOTER_COLUMNS, SITE, SOCIALS, type SocialIconName } from '~/lib/constants'

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452z" />
    </svg>
  )
}

const SOCIAL_ICONS: Record<SocialIconName, typeof XIcon> = {
  x: XIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-ink-700 bg-ink-900/50">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-accent-400/[0.07] blur-[100px]"
      />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-accent-400 font-display text-sm font-bold text-ink-950">
                B
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                {SITE.name}
                <span className="text-accent-400">.</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
              {SITE.tagline}
            </p>
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ label, icon, href }) => {
                const Icon = SOCIAL_ICONS[icon]
                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-9 place-items-center rounded-full border border-ink-600 text-zinc-400 transition-all hover:border-accent-400/40 hover:text-accent-300"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h4 className="font-display text-sm font-medium tracking-wider text-zinc-200 uppercase">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      hash={link.hash}
                      className="text-sm text-zinc-500 transition-colors hover:text-accent-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-4">
            <h4 className="font-display text-sm font-medium tracking-wider text-zinc-200 uppercase">
              New business
            </h4>
            <a
              href={`mailto:${SITE.email}`}
              className="group inline-flex w-fit items-center gap-1.5 font-display text-sm text-accent-300"
            >
              {SITE.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="text-sm text-zinc-500">{SITE.locations}</p>
          </div>
        </div>

        <div className="mt-14 select-none overflow-hidden">
          <p className="bg-gradient-to-b from-ink-600 to-ink-800 bg-clip-text text-center font-display text-[18vw] leading-none font-bold tracking-tighter whitespace-nowrap text-transparent lg:text-[13rem]">
            BINARYCGI
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-ink-700 pt-6 text-xs text-zinc-600 sm:flex-row">
          <p>© {year} {SITE.name} Studio. All rights reserved.</p>
          <p>Built with TanStack Start · Tailwind CSS · Framer Motion</p>
        </div>
      </Container>
    </footer>
  )
}
