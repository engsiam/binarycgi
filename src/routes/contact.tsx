import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { Container } from '~/components/ui/container'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import {
  FieldLabel,
  Input,
  Select,
  Textarea,
} from '~/components/ui/field'
import { Reveal } from '~/components/motion/reveal'
import { useContactStore } from '~/stores/contact-store'
import { BUDGET_OPTIONS } from '~/lib/constants'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const values = useContactStore((s) => s.values)
  const errors = useContactStore((s) => s.errors)
  const status = useContactStore((s) => s.status)
  const setField = useContactStore((s) => s.setField)
  const submit = useContactStore((s) => s.submit)
  const reset = useContactStore((s) => s.reset)

  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      <div
        aria-hidden
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />

      <Container className="relative max-w-3xl">
        <Reveal>
          <Badge>
            <span className="size-1.5 rounded-full bg-accent-400" />
            Let's talk
          </Badge>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-6xl">
            Start a<span className="text-accent-400 italic"> project</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">
            Tell us about your goals and timeline. Every inquiry gets a reply
            from a founder — usually within one business day.
          </p>
        </Reveal>

        <div className="relative mt-12">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <SuccessPanel key="success" onReset={reset} />
            ) : (
              <motion.form
                key="form"
                onSubmit={(e) => {
                  e.preventDefault()
                  void submit()
                }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-6"
                noValidate
              >
                <Reveal delay={0.1}>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="name">Your name</FieldLabel>
                      <Input
                        id="name"
                        value={values.name}
                        onChange={(e) => setField('name', e.target.value)}
                        placeholder="Ada Lovelace"
                        aria-invalid={!!errors.name}
                      />
                      <FieldError message={errors.name} />
                    </div>
                    <div>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => setField('email', e.target.value)}
                        placeholder="ada@company.com"
                        aria-invalid={!!errors.email}
                      />
                      <FieldError message={errors.email} />
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.16}>
                  <div>
                    <FieldLabel htmlFor="budget">Project budget</FieldLabel>
                    <Select
                      id="budget"
                      value={values.budget}
                      onChange={(e) => setField('budget', e.target.value)}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option.value || 'default'} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </Select>
                  </div>
                </Reveal>

                <Reveal delay={0.22}>
                  <div>
                    <FieldLabel htmlFor="message">Project details</FieldLabel>
                    <Textarea
                      id="message"
                      value={values.message}
                      onChange={(e) => setField('message', e.target.value)}
                      placeholder="What are you building, who is it for, and when do you need it?"
                      aria-invalid={!!errors.message}
                    />
                    <FieldError message={errors.message} />
                  </div>
                </Reveal>

                {status === 'error' ? (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  >
                    <AlertCircle className="size-4 shrink-0" />
                    Something went wrong on our end. Please try again.
                  </motion.p>
                ) : null}

                <Reveal delay={0.28}>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="size-5 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <Send className="size-4" />
                      </>
                    )}
                  </Button>
                </Reveal>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-2 text-xs text-red-400">{message}</p>
}

function SuccessPanel({ onReset }: { onReset: () => void }) {
  const firstName = useContactStore((s) => s.values.name.split(' ')[0])
  const email = useContactStore((s) => s.values.email)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-5 rounded-[2rem] border border-accent-400/30 bg-gradient-to-b from-accent-400/[0.08] to-transparent p-14 text-center"
    >
      <motion.span
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
        className="grid size-16 place-items-center rounded-full bg-accent-400 text-ink-950"
      >
        <CheckCircle2 className="size-8" />
      </motion.span>
      <h2 className="font-display text-2xl font-semibold text-white">
        Message received!
      </h2>
      <p className="max-w-sm leading-relaxed text-zinc-400">
        Thanks, {firstName || 'friend'}. We'll get back to you at {email}{' '}
        shortly.
      </p>
      <Button variant="secondary" onClick={onReset}>
        Send another message
      </Button>
    </motion.div>
  )
}
