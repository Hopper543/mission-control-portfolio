import { useNavigate } from 'react-router-dom'
import type { Mission } from '../data/content'
import { Reveal } from './Reveal'

export function StatusChip({ status }: { status: Mission['status'] }) {
  const amber = status === 'IN PROGRESS'
  return (
    <span
      className={`chip ${amber ? 'text-amber border-amber/40' : 'text-go border-go/40'}`}
    >
      {status}
    </span>
  )
}

interface Props {
  mission: Mission
  variant: 'preview' | 'log'
  index?: number
}

export function MissionCard({ mission, variant, index = 0 }: Props) {
  const navigate = useNavigate()
  const isLog = variant === 'log'
  const open = () => navigate(`/missions/${mission.slug}`)

  return (
    <Reveal
      index={index}
      role="link"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          open()
        }
      }}
      className={`panel cursor-pointer flex flex-col transition-[transform,border-color] duration-250 hover:border-amber/55 ${
        isLog
          ? 'px-7 py-[26px] gap-3 hover:-translate-y-[3px]'
          : 'p-[26px] gap-3.5 hover:-translate-y-1'
      }`}
    >
      <div className="flex justify-between items-center gap-3 flex-wrap">
        <span className="font-mono text-[11px] tracking-[0.14em] text-cream/35">
          {isLog ? mission.logMeta : mission.codename}
        </span>
        <StatusChip status={mission.status} />
      </div>
      <div className={`font-semibold tracking-[-0.01em] ${isLog ? 'text-2xl' : 'text-[21px]'}`}>
        {mission.title}
      </div>
      <div className="text-sm leading-relaxed text-cream/55 max-w-[640px]">
        {isLog ? mission.summary : mission.preview}
      </div>
      <div className={`flex gap-2 flex-wrap font-mono text-[10px] tracking-[0.08em] text-cream/45 ${isLog ? '' : 'mt-auto'}`}>
        {(isLog ? mission.tags : mission.previewTags).map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </Reveal>
  )
}
