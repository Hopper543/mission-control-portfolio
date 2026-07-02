import { useEffect, useState } from 'react'
import { pad } from '../lib/effects'

/** Live wall clock — IST display string and UTC timestamp, ticking every second. */
export function useClock() {
  const [time, setTime] = useState({ ist: '--:--:--', utc: 'UTC --:--:--' })

  useEffect(() => {
    const tick = () => {
      const d = new Date()
      setTime({
        ist: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} IST`,
        utc: `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`,
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}
