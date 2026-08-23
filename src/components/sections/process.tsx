import { useScroll, useTransform, motion } from 'framer-motion'
import { useRef } from 'react'
import { Section } from '~/components/ui/section'
import { SectionHeading } from '~/components/ui/section-heading'
import { Container } from '~/components/ui/container'
import { PROCESS_STEPS, type ProcessStep } from '~/lib/constants'

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.75', 'end 0.55'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <Section id="process" className="scroll-mt-20">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process built for{' '}
              <span className="text-accent-400">momentum</span>
            </>
          }
          description="Four phases, zero mystery. You always know what is happening, what is next and what it costs."
        />

        <div ref={ref} className="relative mt-16 lg:mt-20">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-[19px] w-px bg-ink-600 lg:left-1/2"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-accent-400 lg:left-1/2"
          />

          <ol className="flex flex-col gap-12 lg:gap-20">
            {PROCESS_STEPS.map((step, i) => (
              <li key={step.number} className="relative">
                <ProcessStep step={step} index={i} />
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  )
}

function ProcessStep({
  step,
  index,
}: {
  step: ProcessStep
  index: number
}) {
  const left = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 pl-14 lg:w-1/2 lg:pl-0 ${
        left
          ? 'lg:pr-14 lg:text-right'
          : 'lg:ml-auto lg:pl-14'
      }`}
    >
      <span
        aria-hidden
        className={`absolute top-1 left-0 grid size-10 place-items-center rounded-full border border-accent-400/40 bg-ink-950 font-display text-xs font-bold text-accent-400 lg:left-auto ${
          left ? 'lg:-right-5' : 'lg:-left-5'
        }`}
      >
        {step.number}
      </span>
      <h3 className="font-display text-2xl font-semibold text-white">
        {step.title}
      </h3>
      <p className="leading-relaxed text-zinc-400">{step.description}</p>
    </motion.div>
  )
}
