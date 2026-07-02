import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const PAGE_INDEX: Record<string, number> = {
  home: 0,
  missions: 1,
  detail: 2,
  crew: 3,
  transmit: 4,
}

function pageKey(pathname: string): string {
  if (pathname === '/') return 'home'
  if (/^\/missions\/.+/.test(pathname)) return 'detail'
  if (pathname.startsWith('/missions')) return 'missions'
  if (pathname.startsWith('/crew')) return 'crew'
  if (pathname.startsWith('/transmit')) return 'transmit'
  return 'home'
}

/**
 * Persistent rocket: vertical position tracks site progress
 * (page order home → missions → detail → crew → transmit, plus scroll within
 * the page). Exits the top of the viewport near the end of Transmit.
 */
export function RocketProgress({ hidden }: { hidden: boolean }) {
  const { pathname } = useLocation()
  const [y, setY] = useState(0)
  const [small, setSmall] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  )

  useEffect(() => {
    const page = pageKey(pathname)
    const update = () => {
      setSmall(window.innerWidth < 768)
      const idx = PAGE_INDEX[page] ?? 0
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      const frac = Math.max(0, Math.min(1, window.scrollY / max))
      const vh = window.innerHeight
      let progress = (idx + frac) / 5
      if (page === 'transmit' && frac > 0.55) progress = 1.3
      setY(170 + progress * (vh + 260))
    }
    update()
    // page content mounts after route change — measure again once it has
    const settle = window.setTimeout(update, 150)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      clearTimeout(settle)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  const rocketY = hidden ? -280 : y

  return (
    <div
      aria-hidden="true"
      className="fixed left-1/2 -bottom-40 z-15 pointer-events-none"
      style={{
        transform: `translate(-50%, ${-rocketY}px) scale(${small ? 0.62 : 1})`,
        transition: 'transform 1.6s cubic-bezier(0.22,1,0.36,1)',
        filter: 'drop-shadow(0 0 10px rgba(255,176,0,0.35))',
      }}
    >
      <svg width="46" height="100" viewBox="0 0 34 74" fill="none">
        <path d="M17 0 C22 8 25 16 25 26 L25 48 L9 48 L9 26 C9 16 12 8 17 0 Z" fill="#F2F0EB" />
        <circle cx="17" cy="24" r="4.5" fill="#0A0B0D" />
        <circle cx="17" cy="24" r="3" fill="#FFB000" opacity="0.85" />
        <path d="M9 36 L1 52 L9 50 Z" fill="#FFB000" />
        <path d="M25 36 L33 52 L25 50 Z" fill="#FFB000" />
        <path d="M13 48 L21 48 L19 54 L15 54 Z" fill="#6B6B6B" />
        <path
          d="M17 54 C20 58 20 64 17 72 C14 64 14 58 17 54 Z"
          fill="#FFB000"
          style={{ transformOrigin: '17px 54px', animation: 'thrustFlicker 0.18s ease-in-out infinite alternate' }}
        />
      </svg>
    </div>
  )
}
