import { useState } from 'react'
import { ImageSlot } from '../components/ImageSlot'
import { Page, PageKicker, SectionLabel } from '../components/Page'
import { Reveal } from '../components/Reveal'
import { TRAINING_LOG } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'

/** Cursor-following spotlight over the wildlife photo. */
function SpotlightFrame() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [spot, setSpot] = useState({ x: -9999, y: -9999, on: false })

  let overlayStyle: React.CSSProperties
  if (reducedMotion) {
    overlayStyle = { opacity: 0 }
  } else if (spot.on) {
    overlayStyle = {
      background: `radial-gradient(circle 150px at ${spot.x}px ${spot.y}px, rgba(10,11,13,0) 0%, rgba(10,11,13,0.1) 40%, rgba(10,11,13,0.94) 75%)`,
    }
  } else {
    overlayStyle = { background: 'rgba(10,11,13,0.94)' }
  }

  return (
    <div
      className="relative border border-white/10 overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, on: true })
      }}
      onMouseLeave={() => setSpot({ x: -9999, y: -9999, on: false })}
    >
      <ImageSlot
        src="/images/wildlife.jpg"
        alt="Wildlife photograph"
        placeholder="DROP A WILDLIFE SHOT AT public/images/wildlife.jpg"
        className="w-full h-[400px] block"
      />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none transition-opacity duration-300" style={overlayStyle} />
      <div className="absolute bottom-3 left-3.5 pointer-events-none font-mono text-[10px] tracking-[0.14em] text-cream/60">
        CAM.01 // SPOTLIGHT SCAN ACTIVE
      </div>
    </div>
  )
}

export function Crew() {
  return (
    <Page className="px-7 pt-35 pb-30 min-h-dvh">
      <div className="max-w-[860px] mx-auto">
        <PageKicker>02 // CREW MANIFEST</PageKicker>
        <h1 className="m-0 mb-12 font-semibold" style={{ fontSize: 'clamp(34px,5vw,64px)', letterSpacing: '-0.025em' }}>
          About the operator
        </h1>

        <div className="flex gap-9 items-start flex-wrap mb-18">
          <ImageSlot
            src="/images/operator.jpg"
            alt="Y. Kedar Vijay Reddy"
            placeholder="DROP YOUR PHOTO AT public/images/operator.jpg"
            className="w-[150px] h-[150px] shrink-0 rounded-full border border-white/12"
          />
          <div className="flex-1 min-w-[280px]">
            <p className="m-0 mb-[18px] text-[17px] leading-[1.75] text-cream/80">
              I'm a CS student at Amrita who gets obsessed with understanding the <em>why</em> behind
              things — I'll never just take someone's word for it. I love challenges, especially ones
              that force me to learn something new, and I pour myself into solving them thoroughly.
            </p>
            <p className="m-0 text-[17px] leading-[1.75] text-cream/80">
              I naturally gravitate toward leading teams — driven by solving problems collaboratively
              and pushing everyone to do their best work. Outside of code, you'll find me in wildlife
              sanctuaries with a camera, chasing light and animal behavior.
            </p>
          </div>
        </div>

        <div className="mb-18">
          <SectionLabel className="mb-7">{'// TRAINING LOG'}</SectionLabel>
          <div className="flex flex-col border-t border-white/8">
            {TRAINING_LOG.map((row, i) => (
              <Reveal key={i} index={i} className="flex gap-6 py-4 border-b border-white/8 items-baseline">
                <span className={`font-mono text-[12px] tracking-[0.08em] w-24 shrink-0 ${row.now ? 'text-amber' : 'text-cream/35'}`}>
                  {row.date}
                </span>
                <span className={`text-[15px] ${row.now ? 'text-cream' : 'text-cream/85'}`}>{row.entry}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel className="mb-4">{'// OFF-DUTY — FIELD OPS'}</SectionLabel>
          <p className="m-0 mb-5 text-[15px] leading-[1.7] text-cream/55">
            Wildlife photography in the sanctuaries around Bengaluru. Move your cursor across the frame
            to scan. (Also: tennis — used to compete, still play.)
          </p>
          <SpotlightFrame />
        </div>
      </div>
    </Page>
  )
}
