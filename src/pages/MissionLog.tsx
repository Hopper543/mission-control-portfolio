import { MissionCard } from '../components/MissionCard'
import { Page, PageKicker } from '../components/Page'
import { MISSIONS } from '../data/content'

export function MissionLog() {
  return (
    <Page className="px-7 pt-35 pb-30 min-h-dvh">
      <div className="max-w-[1000px] mx-auto">
        <PageKicker>01 // MISSION LOG</PageKicker>
        <h1 className="m-0 mb-12 font-semibold" style={{ fontSize: 'clamp(34px,5vw,64px)', letterSpacing: '-0.025em' }}>
          All missions
        </h1>
        <div className="flex flex-col gap-3.5">
          {MISSIONS.map((m, i) => (
            <MissionCard key={m.slug} mission={m} variant="log" index={i} />
          ))}
        </div>
      </div>
    </Page>
  )
}
