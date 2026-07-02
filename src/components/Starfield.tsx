import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { prefersReducedMotion } from '../lib/effects'

export interface StarfieldHandle {
  /** Kick off the post-launch warp: stars streak downward, decaying over 2s. */
  warp: () => void
}

interface Star {
  x: number
  y: number
  r: number
  s: number
  base: number
  tw: number
  ph: number
  twinkles: boolean
}

const LAYERS = [
  { count: 90, size: 0.8, speed: 0.03, alpha: 0.3 },
  { count: 60, size: 1.3, speed: 0.07, alpha: 0.5 },
  { count: 34, size: 2.0, speed: 0.13, alpha: 0.75 },
]

/** Three-layer parallax starfield with drift, twinkle, and warp mode. */
export const Starfield = forwardRef<StarfieldHandle>(function Starfield(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const warpStart = useRef<number | null>(null)

  useImperativeHandle(ref, () => ({
    warp: () => {
      warpStart.current = performance.now()
    },
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const rm = prefersReducedMotion()

    let stars: Star[] = []
    const make = () => {
      const w = (canvas.width = window.innerWidth)
      const h = (canvas.height = window.innerHeight)
      stars = []
      for (const L of LAYERS) {
        for (let k = 0; k < L.count; k++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: L.size * (0.6 + Math.random() * 0.7),
            s: L.speed * (0.7 + Math.random() * 0.6),
            base: L.alpha * (0.7 + Math.random() * 0.4),
            tw: 2 + Math.random() * 3,
            ph: Math.random() * Math.PI * 2,
            twinkles: Math.random() < 0.4,
          })
        }
      }
    }
    make()

    let raf = 0
    const draw = (now: number) => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#F2F0EB'

      // warp factor: quadratic decay from 1 to 0 over 2s
      let wf = 0
      if (warpStart.current !== null && !rm) {
        const wt = (now - warpStart.current) / 2000
        if (wt < 1) wf = (1 - wt) * (1 - wt)
        else warpStart.current = null
      }

      for (const st of stars) {
        if (!rm) {
          st.x += st.s
          if (st.x > w + 3) st.x = -3
          if (wf > 0) {
            st.y += wf * (st.s * 95 + 1.5)
            if (st.y > h + 5) st.y -= h + 10
          }
        }
        let o = st.base
        if (!rm && st.twinkles && wf === 0) {
          o = st.base * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin((now / 1000) * ((Math.PI * 2) / st.tw) + st.ph)))
        }
        ctx.globalAlpha = o
        if (wf > 0.04) {
          const len = wf * (st.s * 170 + 6)
          ctx.fillRect(st.x - st.r / 2, st.y - len, st.r, len + st.r)
        } else {
          ctx.beginPath()
          ctx.arc(st.x, st.y, st.r, 0, 6.2832)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      if (!rm) raf = requestAnimationFrame(draw)
    }

    if (rm) {
      draw(performance.now())
      const onResize = () => {
        make()
        draw(performance.now())
      }
      window.addEventListener('resize', onResize, { passive: true })
      return () => window.removeEventListener('resize', onResize)
    }

    window.addEventListener('resize', make, { passive: true })
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', make)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  )
})
