import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Route-level wrapper: content fades up on entry, fades on exit. */
export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

/** Small amber mono section label, e.g. "01 // BRIEFING". */
export function SectionLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`font-mono text-[12px] tracking-[0.18em] text-amber ${className}`}>
      {children}
    </div>
  )
}

/** Dim mono kicker above page titles, e.g. "02 // CREW MANIFEST". */
export function PageKicker({ children }: { children: ReactNode }) {
  return (
    <div className="font-mono text-[12px] tracking-[0.18em] text-cream/35 mb-3">{children}</div>
  )
}
