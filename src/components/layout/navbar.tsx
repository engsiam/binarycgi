import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, useLocation } from '@tanstack/react-router'
import { useEffect } from 'react'
import { Container } from '~/components/ui/container'
import { buttonVariants } from '~/components/ui/button'
import { NAV_LINKS } from '~/lib/constants'
import { useUiStore } from '~/stores/ui-store'
import { cn } from '~/lib/utils'

export function Navbar() {
  const scrolled = useUiStore((s) => s.scrolled)
  const setScrolled = useUiStore((s) => s.setScrolled)
  const mobileMenuOpen = useUiStore((s) => s.mobileMenuOpen)
  const toggleMobileMenu = useUiStore((s) => s.toggleMobileMenu)
  const closeMobileMenu = useUiStore((s) => s.closeMobileMenu)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [setScrolled])

  useEffect(() => {
    closeMobileMenu()
  }, [location.href, closeMobileMenu])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-ink-700/60 bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <Container className="flex h-16 items-center justify-between sm:h-[72px]">
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-accent-400 font-display text-sm font-bold text-ink-950 transition-transform duration-300 group-hover:rotate-[-8deg]">
            B
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            BinaryCGI
            <span className="text-accent-400">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to="/"
              hash={link.hash}
              activeOptions={{ exact: false }}
              className="rounded-full px-4 py-2 text-sm text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/contact" className={buttonVariants({ size: 'sm' })}>
            Start a project
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <button
          onClick={toggleMobileMenu}
          className="grid size-10 place-items-center rounded-full text-zinc-300 hover:bg-white/5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-ink-700 bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to="/"
                  hash={link.hash}
                  onClick={closeMobileMenu}
                  className="rounded-xl px-4 py-3 font-display text-base text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className={cn(buttonVariants(), 'mt-2 w-full')}
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  )
}
