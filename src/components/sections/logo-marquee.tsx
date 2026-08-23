import { Container } from '~/components/ui/container'
import { Marquee } from '~/components/motion/marquee'
import { CLIENTS } from '~/lib/constants'

export function LogoMarquee() {
  return (
    <section className="border-y border-ink-700/70 bg-ink-900/40 py-8">
      <Container>
        <p className="mb-6 text-center font-display text-xs tracking-[0.2em] text-zinc-500 uppercase">
          Trusted by ambitious teams
        </p>
      </Container>
      <Marquee speedSeconds={36}>
        {CLIENTS.map((name) => (
          <span
            key={name}
            className="font-display text-xl font-medium whitespace-nowrap text-zinc-600 transition-colors hover:text-zinc-300"
          >
            {name}
          </span>
        ))}
      </Marquee>
    </section>
  )
}
