export const SCRAMBLE_CHARS = '!<>-_\\/[]{}=+*^?#@%&'

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    !!window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Left-to-right character scramble resolve. Returns a cancel function.
 * With reduced motion the text snaps to its final value immediately.
 */
export function scramble(
  text: string,
  dur: number,
  onFrame: (out: string) => void,
  onDone?: () => void,
): () => void {
  if (prefersReducedMotion()) {
    onFrame(text)
    onDone?.()
    return () => {}
  }
  let raf = 0
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / dur)
    const solid = Math.floor(t * text.length)
    let out = text.slice(0, solid)
    for (let j = solid; j < text.length; j++) {
      out +=
        text[j] === ' '
          ? ' '
          : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
    }
    onFrame(out)
    if (t < 1) {
      raf = requestAnimationFrame(step)
    } else {
      onFrame(text)
      onDone?.()
    }
  }
  raf = requestAnimationFrame(step)
  return () => cancelAnimationFrame(raf)
}

/** Cubic ease-out count from 0 to target. Returns a cancel function. */
export function countUp(
  target: number,
  dur: number,
  onFrame: (value: string) => void,
): () => void {
  if (prefersReducedMotion()) {
    onFrame(String(target))
    return () => {}
  }
  let raf = 0
  const start = performance.now()
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / dur)
    const eased = 1 - Math.pow(1 - t, 3)
    onFrame(String(Math.round(eased * target)))
    if (t < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
  return () => cancelAnimationFrame(raf)
}

export const pad = (n: number) => String(n).padStart(2, '0')
