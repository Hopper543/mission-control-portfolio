import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Page, PageKicker, SectionLabel } from '../components/Page'
import { CHANNELS } from '../data/content'
import { scramble } from '../lib/effects'

const IDLE = 'AWAITING TRANSMISSION'
const SUCCESS = 'TRANSMISSION RECEIVED — WILL RESPOND ON THIS CHANNEL'
const FAILURE = 'TRANSMISSION FAILED — RETRY OR USE CH.01'

export function Transmit() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState(IDLE)
  const [failed, setFailed] = useState(false)
  const sending = useRef(false)
  const cancelScramble = useRef(() => {})

  useEffect(() => () => cancelScramble.current(), [])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending.current) return
    sending.current = true
    setFailed(false)
    setStatus('TRANSMITTING…')

    const formId = import.meta.env.VITE_FORMSPREE_ID as string | undefined
    let ok = true
    if (formId) {
      try {
        const res = await fetch(`https://formspree.io/f/${formId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        })
        ok = res.ok
      } catch {
        ok = false
      }
    } else {
      // Demo mode: no VITE_FORMSPREE_ID configured — see README to wire it up.
      console.warn('Transmit form: VITE_FORMSPREE_ID is not set; simulating success.')
      await new Promise((r) => setTimeout(r, 600))
    }

    if (ok) {
      setName('')
      setEmail('')
      setMessage('')
    } else {
      setFailed(true)
    }
    cancelScramble.current = scramble(ok ? SUCCESS : FAILURE, 700, setStatus, () => {
      sending.current = false
    })
  }

  return (
    <Page className="px-7 pt-35 pb-30 min-h-dvh">
      <div className="max-w-[860px] mx-auto">
        <PageKicker>03 // TRANSMIT</PageKicker>
        <h1 className="m-0 mb-12 font-semibold" style={{ fontSize: 'clamp(34px,5vw,64px)', letterSpacing: '-0.025em' }}>
          Open a channel
        </h1>

        <div className="grid gap-12" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          <div>
            <SectionLabel className="mb-5">{'// DIRECT CHANNELS'}</SectionLabel>
            <div className="flex flex-col border-t border-white/8">
              {CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  {...(ch.external ? { target: '_blank', rel: 'noopener' } : {})}
                  className="flex justify-between items-center gap-4 px-1 py-[18px] border-b border-white/8 no-underline text-cream transition-colors duration-200 hover:bg-amber/5"
                >
                  <span className="font-mono text-[13px] tracking-[0.06em]">{ch.id}</span>
                  <span className="font-mono text-[12px] text-cream/50">{ch.value}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel className="mb-5">{'// SEND TRANSMISSION'}</SectionLabel>
            <form onSubmit={submit} className="panel p-[26px] flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-cream/35">CALLSIGN</span>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="field" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-cream/35">FREQUENCY</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="field" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-cream/35">MESSAGE</span>
                <textarea rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Transmission content…" className="field resize-y" />
              </label>
              <button
                type="submit"
                className="bg-amber cursor-pointer text-ink font-mono text-[12px] font-semibold tracking-[0.12em] p-3.5 border-none transition-colors duration-200 hover:bg-amber-bright"
              >
                SEND TRANSMISSION →
              </button>
              <div role="status" className="flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-cream/45">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${failed ? 'bg-amber-bright' : 'bg-amber'}`}
                  style={{ animation: 'dotPulse 2.2s ease-in-out infinite' }}
                />
                <span>{status}</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Page>
  )
}
