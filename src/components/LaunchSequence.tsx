import { useEffect, useRef, useState } from 'react'
import { BOOT_LINES } from '../data/content'
import { scramble } from '../lib/effects'

interface Props {
  /** Fired when the hero should mount and the starfield should warp (t+1950ms after ignition). */
  onArrive: () => void
  /** Fired when the overlay has fully faded and can unmount. */
  onDone: () => void
}

const COUNTDOWN = ['5', '4', '3', '2', '1', 'IGNITION']

/**
 * Once-per-session boot overlay: scramble-typed boot lines, amber countdown,
 * ignition (flame + ground flash + smoke + shake), liftoff, crossfade to hero.
 */
export function LaunchSequence({ onArrive, onDone }: Props) {
  const [bootLines, setBootLines] = useState<string[]>([])
  const [countdown, setCountdown] = useState('')
  const [rocketOn, setRocketOn] = useState(false)
  const [lift, setLift] = useState(false)
  const [fading, setFading] = useState(false)

  const callbacks = useRef({ onArrive, onDone })
  callbacks.current = { onArrive, onDone }

  useEffect(() => {
    const timers: number[] = []
    let cancelScramble = () => {}
    let cancelled = false
    const after = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms))
    }

    const startCountdown = () => {
      let i = 0
      const step = () => {
        if (cancelled) return
        setCountdown(COUNTDOWN[i])
        if (COUNTDOWN[i] === 'IGNITION') {
          after(500, () => setRocketOn(true))
          after(880, () => setLift(true))
          after(1950, () => callbacks.current.onArrive())
          after(2000, () => setFading(true))
          after(2850, () => {
            try {
              sessionStorage.setItem('mc_launch_done', '1')
            } catch {
              /* private browsing */
            }
            callbacks.current.onDone()
          })
          return
        }
        i++
        after(440, step)
      }
      step()
    }

    let line = 0
    const nextLine = () => {
      if (cancelled) return
      if (line >= BOOT_LINES.length) {
        startCountdown()
        return
      }
      const idx = line
      setBootLines((prev) => [...prev, ''])
      cancelScramble = scramble(
        BOOT_LINES[idx],
        220,
        (out) =>
          setBootLines((prev) => {
            const next = prev.slice()
            next[idx] = out
            return next
          }),
        () => {
          line++
          nextLine()
        },
      )
    }
    nextLine()

    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
      cancelScramble()
    }
  }, [])

  return (
    <div
      className="fixed inset-0 z-9998 bg-ink flex flex-col items-center justify-center p-10 overflow-hidden transition-opacity duration-800"
      style={{
        opacity: fading ? 0 : 1,
        animation: rocketOn && !fading ? 'shake 0.18s linear 5' : undefined,
      }}
    >
      <div className="font-mono text-[13px] leading-loose text-cream/70 min-w-[340px] mb-9">
        {bootLines.map((l, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-amber">&gt;</span>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <div
        className="font-mono text-[56px] font-semibold text-amber min-h-[72px] tracking-[0.08em]"
        style={{ textShadow: '0 0 28px rgba(255,176,0,0.5)' }}
      >
        {countdown}
      </div>

      {/* launchpad scene */}
      <div className="absolute bottom-0 left-0 right-0 h-[300px] flex justify-center" aria-hidden="true">
        <div className="relative w-[320px]">
          {rocketOn && (
            <>
              {/* ignition ground flash */}
              <div
                className="absolute -bottom-2.5 left-1/2 -ml-40 w-[320px] h-[150px] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 100%, rgba(255,246,216,0.85) 0%, rgba(255,176,0,0.55) 30%, rgba(255,107,53,0.25) 55%, transparent 75%)',
                  animation: 'igniteGlow 1.3s ease-out both',
                }}
              />
              {/* smoke burst */}
              <div className="absolute bottom-[34px] left-1/2 w-4 h-4 -ml-[30px] rounded-full bg-cream/30 blur-[5px]" style={{ animation: 'puffL 1.2s ease-out both' }} />
              <div className="absolute bottom-10 left-1/2 w-[22px] h-[22px] -ml-4 rounded-full bg-cream/25 blur-[6px]" style={{ animation: 'puffL 1.45s ease-out 0.06s both' }} />
              <div className="absolute bottom-[30px] left-1/2 w-3.5 h-3.5 -ml-10 rounded-full blur-[4px]" style={{ background: 'rgba(255,200,90,0.3)', animation: 'puffL 1s ease-out 0.12s both' }} />
              <div className="absolute bottom-9 left-1/2 w-[18px] h-[18px] ml-3.5 rounded-full bg-cream/30 blur-[5px]" style={{ animation: 'puffR 1.25s ease-out both' }} />
              <div className="absolute bottom-[42px] left-1/2 w-6 h-6 ml-0 rounded-full bg-cream/22 blur-[7px]" style={{ animation: 'puffR 1.5s ease-out 0.08s both' }} />
              <div className="absolute bottom-[30px] left-1/2 w-3.5 h-3.5 ml-[26px] rounded-full blur-[4px]" style={{ background: 'rgba(255,200,90,0.3)', animation: 'puffR 1.05s ease-out 0.14s both' }} />
            </>
          )}

          {/* rocket */}
          <div
            className="absolute bottom-[42px] left-1/2"
            style={{
              transform: `translate(-50%, 0) translateY(${lift ? '-140vh' : '0px'})`,
              transition: 'transform 1.6s cubic-bezier(0.5,0,0.75,0.35)',
              filter: 'drop-shadow(0 0 18px rgba(255,176,0,0.45))',
            }}
          >
            <svg width="96" height="192" viewBox="0 0 34 68" fill="none" className="block">
              <path d="M17 0 C22 8 25 16 25 26 L25 48 L9 48 L9 26 C9 16 12 8 17 0 Z" fill="#F2F0EB" />
              <circle cx="17" cy="24" r="4.5" fill="#0A0B0D" />
              <circle cx="17" cy="24" r="3" fill="#FFB000" opacity="0.85" />
              <path d="M9 36 L1 52 L9 50 Z" fill="#FFB000" />
              <path d="M25 36 L33 52 L25 50 Z" fill="#FFB000" />
              <path d="M13 48 L21 48 L19 54 L15 54 Z" fill="#6B6B6B" />
            </svg>
            {rocketOn && (
              <>
                <div
                  className="absolute top-full left-1/2 -mt-11 w-[42px] h-[134px] blur-[2px]"
                  style={{
                    transformOrigin: '50% 0',
                    background:
                      'linear-gradient(to bottom, #FFF6D8 0%, #FFB000 35%, rgba(255,107,53,0.75) 65%, rgba(255,107,53,0) 100%)',
                    borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%',
                    animation: 'flameFlicker 0.12s linear infinite',
                  }}
                />
                <div
                  className="absolute top-full left-1/2 -mt-[42px] w-[17px] h-[74px] blur-[1px]"
                  style={{
                    transformOrigin: '50% 0',
                    background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFF6D8 45%, rgba(255,246,216,0) 100%)',
                    borderRadius: '50% 50% 50% 50% / 30% 30% 70% 70%',
                    animation: 'flameFlicker 0.09s linear infinite',
                  }}
                />
              </>
            )}
          </div>

          {/* launchpad: platform, struts, gantry */}
          <div className="absolute bottom-9 left-[60px] right-[60px] h-1 bg-white/30" />
          <div className="absolute bottom-0 left-[104px] w-1 h-9 bg-white/18" style={{ transform: 'skewX(16deg)' }} />
          <div className="absolute bottom-0 right-[104px] w-1 h-9 bg-white/18" style={{ transform: 'skewX(-16deg)' }} />
          <div className="absolute bottom-9 left-11 w-1 h-[178px] bg-white/12" />
          <div className="absolute bottom-[208px] left-11 w-14 h-[3px] bg-white/12" />
          <div className="absolute bottom-[140px] left-11 w-11 h-[3px] bg-white/9" />
        </div>
      </div>
    </div>
  )
}
