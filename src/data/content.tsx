import type { ReactNode } from 'react'

export type MissionStatus = 'IN PROGRESS' | 'COMPLETE'

export interface TelemetryPanel {
  label: string
  value: string
  /** lg = 36px metric, md = 28px date, sm = 22px word */
  size: 'lg' | 'md' | 'sm'
  sub: string
  subAmber?: boolean
}

export interface Mission {
  slug: string
  codename: string
  logMeta: string
  title: string
  status: MissionStatus
  detailMeta: string[]
  preview: string
  summary: string
  previewTags: string[]
  tags: string[]
  briefing: string
  approach: ReactNode[]
  telemetry: TelemetryPanel[]
  log: string
  links: { label: string; href: string }[]
}

export const MISSIONS: Mission[] = [
  {
    slug: 'bah',
    codename: 'TV-01 // TERMINAL VELOCITY',
    logMeta: 'TV-01 // TERMINAL VELOCITY — 2026, ACTIVE',
    title: 'Satellite Temporal Frame Interpolation',
    status: 'IN PROGRESS',
    detailMeta: ['2026 — SUBMISSION PHASE', 'ROLE: TEAM LEAD'],
    preview:
      'Synthesizing intermediate frames between geostationary satellite captures — ISRO BAH 2026, team lead.',
    summary:
      'Increase the effective temporal resolution of geostationary satellite imagery by synthesizing the frames between captures. ISRO Bharatiya Antariksh Hackathon 2026 — leading team Terminal Velocity.',
    previewTags: ['PYTHON', 'PYTORCH', 'REMOTE SENSING'],
    tags: ['PYTHON', 'PYTORCH', 'OPENCV', 'REMOTE SENSING'],
    briefing:
      'Geostationary weather satellites capture imagery at fixed intervals — everything that happens between captures is lost. For fast-evolving systems like convective storms, that gap matters. The ISRO Bharatiya Antariksh Hackathon 2026 challenge: synthesize the missing intermediate frames, increasing effective temporal resolution without new hardware in orbit.',
    approach: [
      <>Leading team <strong>Terminal Velocity</strong> — owning architecture decisions and the evaluation protocol.</>,
      <>Motion-aware deep interpolation rather than naive frame blending — cloud systems move, they don't crossfade.</>,
      <>Evaluation against held-out real frames using PSNR / SSIM, so quality claims are measurable, not visual vibes.</>,
      <>Pipeline built to handle large multi-band satellite frames without exhausting memory.</>,
    ],
    telemetry: [
      { label: 'PSNR', value: '—', size: 'lg', sub: 'AWAITING FINAL RUN', subAmber: true },
      { label: 'SSIM', value: '—', size: 'lg', sub: 'AWAITING FINAL RUN', subAmber: true },
      { label: 'PHASE', value: 'SUBMISSION', size: 'sm', sub: 'BAH 2026' },
    ],
    log: "The hard part isn't the model — it's leading a team while the pipeline is still moving. Keeping four people unblocked, deciding what's good enough to freeze, and resisting the urge to rewrite everything a week before submission. Final metrics land here once the run completes.",
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/Hopper543' }],
  },
  {
    slug: 'aging',
    codename: 'SG-01 // SURROGATE',
    logMeta: 'SG-01 // SURROGATE — 2025, PAPER',
    title: 'Aging-Prediction Surrogate Model',
    status: 'COMPLETE',
    detailMeta: ['2025 — RESEARCH PAPER'],
    preview:
      'Research paper — an ML surrogate that predicts silicon aging for edge-AI scheduling decisions.',
    summary:
      'An ML surrogate that predicts per-core silicon aging fast enough for runtime edge-AI scheduling — replacing physical models too slow to consult on-device.',
    previewTags: ['PYTHON', 'SCIKIT-LEARN', 'EDGE AI'],
    tags: ['PYTHON', 'SCIKIT-LEARN', 'EDGE AI'],
    briefing:
      'Silicon degrades — and cores under heavier thermal and voltage stress degrade faster. An edge-AI scheduler that knows how each core is aging can spread wear and extend device lifetime. The problem: physical aging models are far too slow to consult at runtime. The fix: train an ML surrogate that approximates them at a fraction of the cost.',
    approach: [
      <><strong>By-core train/test split</strong> — the model is evaluated on cores it never saw during training, so results measure generalization, not memorization.</>,
      <><strong>Noise injection</strong> into training data — forcing the model to learn the aging trend instead of curve-fitting to simulator artifacts.</>,
      <>Kept the model deliberately lightweight so it's actually usable inside a runtime scheduling loop.</>,
    ],
    telemetry: [
      { label: 'PREDICTION ERROR', value: '—', size: 'lg', sub: 'FIGURES PENDING', subAmber: true },
      { label: 'VS PHYSICAL MODEL', value: '—', size: 'lg', sub: 'FIGURES PENDING', subAmber: true },
      { label: 'EVAL PROTOCOL', value: 'BY-CORE', size: 'sm', sub: 'UNSEEN-CORE SPLIT' },
    ],
    log: 'The hardest part was proving the model generalized rather than just scoring well. Both defining decisions — the by-core split and noise injection — came from distrusting my own early results. Numbers that look too good usually are.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/Hopper543' }],
  },
  {
    slug: 'farm',
    codename: 'AG-01 // GREENFIELD',
    logMeta: 'AG-01 // GREENFIELD — 2025',
    title: 'Sustainable Farming Assistant',
    status: 'COMPLETE',
    detailMeta: ['2025 — FULL-STACK APP'],
    preview:
      'Full-stack app helping small farms make sustainable crop decisions — conceived in semester 2, shipped mid-2025.',
    summary:
      'Full-stack app helping small farms make sustainable crop decisions. Conceived as a 2nd-semester project, built and shipped June 2025.',
    previewTags: ['REACT', 'NODE.JS', 'CLAUDE API'],
    tags: ['REACT', 'NODE.JS', 'CLAUDE API'],
    briefing:
      'Small farms make high-stakes decisions — what to plant, when, how to keep soil healthy — with little decision support. Conceived as a 2nd-semester project: an assistant that turns sustainable-farming guidance into something a farmer can actually act on.',
    approach: [
      <>Full-stack build — React front end, Node.js back end — my first end-to-end shipped app.</>,
      <>Claude API as the reasoning layer for personalized crop and sustainability guidance.</>,
      <>Built with an agentic dev workflow (Claude as pair programmer) — from concept to working app in one summer sprint.</>,
    ],
    telemetry: [
      { label: 'CONCEIVED', value: '2025.01', size: 'md', sub: 'SEMESTER 2' },
      { label: 'SHIPPED', value: '2025.06', size: 'md', sub: 'ONE SUMMER SPRINT' },
      { label: 'STACK', value: 'FULL-STACK', size: 'sm', sub: 'REACT + NODE + CLAUDE' },
    ],
    log: 'First full ship taught me scoping: the feature list I wrote in January would have taken a year. Cutting it down to what one person could actually finish — and finishing it — was worth more than any single technical lesson.',
    links: [{ label: 'GITHUB ↗', href: 'https://github.com/Hopper543' }],
  },
]

export const getMission = (slug: string | undefined) =>
  MISSIONS.find((m) => m.slug === slug)

export interface SystemPanel {
  id: string
  items: string[]
  /** go = green steady dot, training = amber pulsing dot */
  state: 'go' | 'training'
  /** SYS.04 gets the amber accent treatment */
  accent?: boolean
}

export const SYSTEMS: SystemPanel[] = [
  { id: 'SYS.01 — LANGUAGES', state: 'go', items: ['Python', 'JavaScript / TypeScript', 'C', 'SQL'] },
  { id: 'SYS.02 — ML / AI', state: 'training', items: ['PyTorch', 'OpenCV', 'scikit-learn', 'Surrogate modeling'] },
  { id: 'SYS.03 — TOOLS', state: 'go', items: ['Git / GitHub', 'Linux', 'React + Node.js', 'Claude (agentic dev)'] },
  { id: 'SYS.04 — IN TRAINING', state: 'training', accent: true, items: ["ML specialization (summer '26)", 'Deep learning for vision', 'Model deployment'] },
]

export const TRAINING_LOG: { date: string; entry: string; now?: boolean }[] = [
  { date: '2024.08', entry: 'Started CSE @ Amrita, Bengaluru' },
  { date: '2025.01', entry: 'Conceptualized Sustainable Farming Assistant (2nd-semester project)' },
  { date: '2025.06', entry: 'Built and shipped Sustainable Farming Assistant (with Claude)' },
  { date: '2026.06', entry: 'Started ML specialization — summer focus' },
  { date: '2026.06', entry: 'Avalara tech talk — "Building AI Agents with Skills", Pune' },
  { date: 'NOW', entry: 'BAH 2026 submission phase (team lead) + Flipkart GRID 8.0 active', now: true },
]

export const FOOTER_MSGS = [
  'ACTIVE: BAH 2026 — TEMPORAL FRAME INTERPOLATION',
  'PARALLEL OP: FLIPKART GRID 8.0',
  'STATUS: ML SPECIALIZATION IN PROGRESS',
]

export const TAGLINE = 'BUILDING INTELLIGENT SYSTEMS // ML ENGINEER AT HEART'

export const BOOT_LINES = [
  'INITIALIZING TELEMETRY ......... OK',
  'LOADING MISSION ARCHIVE ........ OK',
  'ESTABLISHING UPLINK ............ OK',
  'LAUNCH SYSTEMS ARMED',
]

export const CHANNELS = [
  { id: 'CH.01 — EMAIL', value: 'ykedarvijay@gmail.com ↗', href: 'mailto:ykedarvijay@gmail.com', external: false },
  { id: 'CH.02 — LINKEDIN', value: 'kedar-vijay ↗', href: 'https://www.linkedin.com/in/kedar-vijay-a8b966326/', external: true },
  { id: 'CH.03 — GITHUB', value: 'Hopper543 ↗', href: 'https://github.com/Hopper543', external: true },
]
