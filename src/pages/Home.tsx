import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MissionCard } from '../components/MissionCard'
import { Page } from '../components/Page'
import { Reveal } from '../components/Reveal'
import { useLaunch } from '../context/launch'
import { MISSIONS, SYSTEMS, TAGLINE } from '../data/content'
import { useTelemetry } from '../hooks/useTelemetry'
import { scramble } from '../lib/effects'

const NAME_WORDS = ['Y.', 'Kedar', 'Vijay', 'Reddy']

function Hero() {
  const t = useTelemetry()
  const [tagline, setTagline] = useState('')

  useEffect(() => {
    let cancel = () => {}
    const id = setTimeout(() => {
      cancel = scramble(TAGLINE, 900, setTagline)
    }, 400)
    return () => {
      clearTimeout(id)
      cancel()
    }
  }, [])

  return (
    <div
      className="relative max-w-[1200px] mx-auto w-full flex flex-col gap-12"
      style={{ animation: 'pageArrive 1.4s cubic-bezier(0.22,1,0.36,1) both' }}
    >
      <div>
        <div
          className="font-mono text-[12px] tracking-[0.18em] text-cream/35 mb-6"
          style={{ animation: 'fadeUp 0.5s ease both' }}
        >
          {'// MISSION CONTROL — BENGALURU, IN'}
        </div>
        <h1
          className="m-0 font-semibold flex flex-wrap"
          style={{
            fontSize: 'clamp(44px, 8.5vw, 112px)',
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
            columnGap: '0.28em',
          }}
        >
          {NAME_WORDS.map((w, i) => (
            <span
              key={w}
              className={w === 'Reddy' ? 'text-amber' : undefined}
              style={{ animation: `blurIn 0.7s ease ${0.05 + i * 0.1}s both` }}
            >
              {w}
            </span>
          ))}
        </h1>
        <div
          className="mt-[22px] font-mono tracking-[0.08em] text-cream/60 min-h-[1.6em]"
          style={{ fontSize: 'clamp(13px, 1.6vw, 16px)' }}
        >
          <span>{tagline}</span>
          <span
            aria-hidden="true"
            className="inline-block w-2 bg-amber ml-1.5 align-text-bottom"
            style={{ height: '1.1em', animation: 'caretBlink 1s step-end infinite' }}
          />
        </div>
      </div>

      <div
        className="grid gap-3.5"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}
        aria-label="Live telemetry"
      >
        {(
          [
            { label: 'GH REPOSITORIES', value: t.repos, sub: t.ghSub, delay: 0.7 },
            { label: 'LEETCODE SOLVED', value: t.solved, sub: t.lcSub, delay: 0.8 },
          ] as const
        ).map((p) => (
          <div key={p.label} className="panel px-[22px] py-5" style={{ animation: `fadeUp 0.6s ease ${p.delay}s both` }}>
            <div className="font-mono text-[11px] tracking-[0.16em] text-cream/35">{p.label}</div>
            <div className="font-mono text-[40px] font-semibold text-cream mt-2.5 mb-1.5">{p.value}</div>
            <div className="font-mono text-[11px] tracking-[0.1em] text-cream/35">{p.sub}</div>
          </div>
        ))}
        <div className="panel px-[22px] py-5" style={{ animation: 'fadeUp 0.6s ease 0.9s both' }}>
          <div className="font-mono text-[11px] tracking-[0.16em] text-cream/35">LATEST COMMIT</div>
          <div className="font-mono text-[15px] leading-normal text-cream mt-3 mb-2 min-h-11 overflow-hidden">{t.commitMsg}</div>
          <div className="font-mono text-[11px] tracking-[0.1em] text-cream/35">{t.commitDate}</div>
        </div>
        <div
          className="px-[22px] py-5 border border-amber/35"
          style={{ background: 'rgba(255,176,0,0.05)', animation: 'fadeUp 0.6s ease 1s both' }}
        >
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-amber">
            <span className="w-1.5 h-1.5 rounded-full bg-amber" style={{ animation: 'dotPulse 2.2s ease-in-out infinite' }} />
            <span>CURRENT MISSION</span>
          </div>
          <div className="font-mono text-[15px] leading-normal text-cream mt-3 mb-2">BAH 2026 — TEMPORAL FRAME INTERPOLATION</div>
          <div className="font-mono text-[11px] tracking-[0.1em] text-amber/60">TEAM LEAD // TERMINAL VELOCITY</div>
        </div>
      </div>
    </div>
  )
}

export function Home() {
  const { heroVisible } = useLaunch()

  return (
    <Page>
      {/* HERO */}
      <section className="relative min-h-dvh flex flex-col justify-center px-7 pt-30 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />
        {heroVisible && <Hero />}
      </section>

      {/* SYSTEMS */}
      <section className="px-7 py-24 border-t border-white/6">
        <div className="max-w-[1200px] mx-auto">
          <div className="font-mono text-[12px] tracking-[0.18em] text-cream/35 mb-3">{'// SYSTEMS'}</div>
          <h2 className="m-0 mb-10 font-semibold" style={{ fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-0.02em' }}>
            Onboard capabilities
          </h2>
          <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {SYSTEMS.map((sys, i) => (
              <Reveal key={sys.id} index={i} className={`p-6 ${sys.accent ? 'border border-amber/25' : 'panel'}`} >
                <div className="flex items-center justify-between mb-[18px]" style={sys.accent ? { background: undefined } : undefined}>
                  <span className={`font-mono text-[11px] tracking-[0.16em] ${sys.accent ? 'text-amber' : 'text-cream/35'}`}>
                    {sys.id}
                  </span>
                  <span
                    className={`w-[7px] h-[7px] rounded-full ${sys.state === 'go' ? 'bg-go' : 'bg-amber'}`}
                    style={{ animation: `${sys.state === 'go' ? 'greenPulse' : 'dotPulse'} 2.6s ease-in-out infinite` }}
                  />
                </div>
                <div className="flex flex-col gap-2 text-[15px] text-cream/85">
                  {sys.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION PREVIEW */}
      <section className="px-7 pt-24 pb-30 border-t border-white/6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex items-baseline justify-between gap-4 flex-wrap mb-10">
            <div>
              <div className="font-mono text-[12px] tracking-[0.18em] text-cream/35 mb-3">{'// MISSION ARCHIVE'}</div>
              <h2 className="m-0 font-semibold" style={{ fontSize: 'clamp(28px,3.5vw,44px)', letterSpacing: '-0.02em' }}>
                Featured missions
              </h2>
            </div>
            <Link
              to="/missions"
              className="py-0.5 text-amber font-mono text-[12px] tracking-[0.1em] no-underline border-b border-transparent hover:border-amber"
            >
              FULL LOG →
            </Link>
          </div>
          <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {MISSIONS.map((m, i) => (
              <MissionCard key={m.slug} mission={m} variant="preview" index={i} />
            ))}
          </div>
        </div>
      </section>
    </Page>
  )
}
