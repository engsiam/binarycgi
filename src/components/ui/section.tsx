import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '~/lib/utils'

export function Section({
  id,
  children,
  className,
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <motion.section
      id={id}
      className={cn('relative py-20 sm:py-28', className)}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.section>
  )
}
