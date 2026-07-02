import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  /** Position in a staggered group — 90ms per step, in viewport order. */
  index?: number
  onClick?: () => void
  role?: string
  tabIndex?: number
  onKeyDown?: (e: React.KeyboardEvent) => void
}

/** Scroll-triggered reveal: fade + 18px rise, once, staggered by index. */
export function Reveal({ children, className, index = 0, ...rest }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: 'easeOut', delay: index * 0.09 }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
