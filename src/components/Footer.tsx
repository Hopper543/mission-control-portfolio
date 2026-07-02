import { useEffect, useState } from 'react'
import { FOOTER_MSGS } from '../data/content'
import { useClock } from '../hooks/useClock'

export function Footer() {
  const { utc } = useClock()
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % FOOTER_MSGS.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer
      className="relative z-1 border-t border-white/7 px-7 py-4 flex items-center justify-between gap-4 flex-wrap font-mono text-[11px] tracking-[0.08em] text-cream/35"
      style={{ background: 'rgba(10,11,13,0.7)' }}
    >
      <span>{utc}</span>
      <span className="text-cream/50">{FOOTER_MSGS[idx]}</span>
      <span className="flex gap-[18px]">
        <a href="https://github.com/Hopper543" target="_blank" rel="noopener" className="text-cream/45 no-underline hover:text-amber">GITHUB</a>
        <a href="https://www.linkedin.com/in/kedar-vijay-a8b966326/" target="_blank" rel="noopener" className="text-cream/45 no-underline hover:text-amber">LINKEDIN</a>
        <a href="mailto:ykedarvijay@gmail.com" className="text-cream/45 no-underline hover:text-amber">EMAIL</a>
      </span>
    </footer>
  )
}
