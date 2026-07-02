import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useClock } from '../hooks/useClock'
import { useMediaQuery } from '../hooks/useMediaQuery'

const LINKS = [
  { to: '/missions', label: '01 // MISSIONS' },
  { to: '/crew', label: '02 // CREW' },
  { to: '/transmit', label: '03 // TRANSMIT' },
]

export function Nav() {
  const { ist } = useClock()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile panel whenever navigation happens
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-100">
      <div
        className="absolute inset-0 border-b border-white/7 transition-opacity duration-350"
        style={{
          background: 'rgba(10,11,13,0.8)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          opacity: scrolled || menuOpen ? 1 : 0,
        }}
      />
      <nav
        aria-label="Primary"
        className="relative flex items-center justify-between gap-4 px-7 h-[60px] font-mono text-[12px] tracking-[0.06em]"
      >
        <div className="flex items-center gap-7 flex-wrap">
          <Link to="/" className="text-cream font-semibold tracking-[0.1em] no-underline">
            KV<span className="text-amber">//</span>MISSION CONTROL
          </Link>
          {!isMobile &&
            LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-0.5 text-cream/55 tracking-[0.08em] no-underline border-b border-transparent transition-colors duration-200 hover:text-cream hover:border-amber"
              >
                {l.label}
              </Link>
            ))}
        </div>
        <div className="flex items-center gap-[18px]">
          {!isMobile && (
            <span aria-hidden="true" className="text-cream/55">
              {ist}
            </span>
          )}
          <span role="status" className="flex items-center gap-2 text-cream/55">
            <span
              className="w-[7px] h-[7px] rounded-full bg-amber"
              style={{ animation: 'dotPulse 2.2s ease-in-out infinite' }}
            />
            <span>SYSTEMS NOMINAL</span>
          </span>
          {isMobile && (
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="rounded-full cursor-pointer px-4 py-2 text-cream font-mono text-[11px] tracking-[0.12em] border border-white/15"
              style={{ background: 'rgba(15,17,20,0.9)' }}
            >
              {menuOpen ? 'CLOSE ✕' : 'MENU ≡'}
            </button>
          )}
        </div>
      </nav>
      {isMobile && (
        <div
          className="relative grid"
          style={{
            gridTemplateRows: menuOpen ? '1fr' : '0fr',
            transition: 'grid-template-rows 0.35s ease',
            background: 'rgba(10,11,13,0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            borderBottom: menuOpen ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
          }}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col px-7 pt-2 pb-5 gap-1 font-mono">
              {LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-left py-3 text-cream/75 no-underline text-[14px] tracking-[0.1em] border-b border-white/7"
                >
                  {l.label}
                </Link>
              ))}
              <span className="pt-3.5 text-[11px] tracking-[0.08em] text-cream/35">{ist}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
