import { Link, Navigate, useParams } from 'react-router-dom'
import { StatusChip } from '../components/MissionCard'
import { Page, SectionLabel } from '../components/Page'
import { Reveal } from '../components/Reveal'
import { getMission } from '../data/content'

const VALUE_STYLES = {
  lg: 'text-[36px] mt-2 mb-1',
  md: 'text-[28px] mt-2.5 mb-1',
  sm: 'text-[22px] mt-3.5 mb-1',
} as const

export function MissionDetail() {
  const { slug } = useParams()
  const mission = getMission(slug)

  if (!mission) return <Navigate to="/missions" replace />

  return (
    <Page className="px-7 pt-35 pb-30 min-h-dvh">
      <article className="max-w-[860px] mx-auto">
        <Link
          to="/missions"
          className="inline-block pb-8 text-cream/45 no-underline font-mono text-[12px] tracking-[0.1em] hover:text-amber"
        >
          ← 01 // MISSION LOG
        </Link>
        <div className="font-mono text-[12px] tracking-[0.16em] text-cream/35 mb-3.5">{mission.codename}</div>
        <h1
          className="m-0 mb-5 font-semibold"
          style={{ fontSize: 'clamp(32px,4.5vw,56px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}
        >
          {mission.title}
        </h1>
        <div className="flex items-center gap-3.5 flex-wrap mb-12 font-mono text-[11px] tracking-[0.1em]">
          <StatusChip status={mission.status} />
          {mission.detailMeta.map((m) => (
            <span key={m} className="text-cream/45">
              {m}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-11">
          <div>
            <SectionLabel className="mb-3.5">01 // BRIEFING</SectionLabel>
            <p className="m-0 text-[17px] leading-[1.75] text-cream/80">{mission.briefing}</p>
          </div>

          <div>
            <SectionLabel className="mb-3.5">02 // APPROACH</SectionLabel>
            <ul className="m-0 pl-5 text-[16px] leading-[1.9] text-cream/80">
              {mission.approach.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>

          <div>
            <SectionLabel className="mb-4">03 // TELEMETRY</SectionLabel>
            <div className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
              {mission.telemetry.map((p, i) => (
                <Reveal key={p.label} index={i} className="panel p-5">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-cream/35">{p.label}</div>
                  <div className={`font-mono font-semibold ${VALUE_STYLES[p.size]}`}>{p.value}</div>
                  <div className={`font-mono text-[10px] tracking-[0.08em] ${p.subAmber ? 'text-amber' : 'text-cream/35'}`}>
                    {p.sub}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <SectionLabel className="mb-3.5">04 // LOG</SectionLabel>
            <p className="m-0 text-[16px] leading-[1.75] text-cream/65">{mission.log}</p>
          </div>

          <div>
            <SectionLabel className="mb-3.5">05 // LINKS</SectionLabel>
            <div className="flex gap-3 flex-wrap">
              {mission.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener"
                  className="font-mono text-[12px] tracking-[0.1em] text-cream no-underline border border-white/15 px-[18px] py-2.5 transition-colors duration-200 hover:border-amber hover:text-amber"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Page>
  )
}
