# Handoff: Mission Control Portfolio

## Overview
A multi-page software-engineer portfolio for **Y. Kedar Vijay Reddy**, styled as a satellite/mission-operations console. Projects are "missions," skills are "systems," and live data (GitHub, LeetCode) makes it read as an active console. Five pages: Mission Control (landing), Mission Log (projects), Mission Detail ×3, Crew (about), Transmit (contact).

## About the Design Files
The files in this bundle are **design references created in HTML** — a working prototype showing intended look and behavior, not production code to copy directly. The task is to **recreate this design in a real codebase**. Target stack (per the original spec): **React + TypeScript + Vite + Tailwind CSS + Framer Motion**, `lucide-react` for icons, with real routing (`/`, `/missions`, `/missions/[slug]`, `/crew`, `/transmit`). The prototype uses in-memory page switching; replace with React Router or file-based routing.

`Mission Control Portfolio.dc.html` contains the full template (markup + inline styles) and a logic class (all behavior: boot sequence, clock, fetches, count-ups, scramble, reveals, spotlight). `image-slot.js` is a prototype-only placeholder component — replace with real `<img>` assets in production.

## Fidelity
**High-fidelity.** Colors, typography, spacing, copy, and interactions are final intent. Recreate pixel-perfectly.

## Design Tokens
- Background: `#0A0B0D`; panel background: `rgba(15,17,20,0.7)`
- Accent (phosphor amber): `#FFB000`; hover-bright: `#FFC940`; accent border: `rgba(255,176,0,0.4)`
- Success/complete green: `#4ADE80`
- Text: `#F2F0EB` at 100% (primary), 55–60% (secondary), 32–35% (tertiary/labels)
- Borders: `1px solid rgba(255,255,255,0.08–0.12)`, no border-radius anywhere except the mobile menu pill (`999px`)
- Fonts: **Space Grotesk** (400–700) for headings/body; **JetBrains Mono** (400–600) for all data, labels, stats, timestamps, nav
- Label style: 10–12px mono, `letter-spacing: 0.1–0.18em`, uppercase, `// ` prefixes
- Dot-grid texture: `radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)`, `background-size: 26px 26px` (hero only)
- Spacing: sections `padding: 96–140px 28px`; grids `gap: 14px`; content max-widths 1200px (landing), 1000px (log), 860px (detail/crew/transmit)

## Screens / Views

### 1. Mission Control `/`
- **Hero** (100dvh, dot-grid overlay): location label → H1 name (`clamp(44px, 8.5vw, 112px)`, weight 600, letter-spacing −0.03em, "Reddy" in amber) with word-by-word blur-in (staggered 0.1s) → mono tagline `BUILDING INTELLIGENT SYSTEMS // ML ENGINEER AT HEART` revealed by character-scramble with blinking amber caret.
- **Live stat cluster** (auto-fit grid, min 220px): GH REPOSITORIES (live, count-up), LEETCODE SOLVED (live, count-up), LATEST COMMIT (live message + date), CURRENT MISSION (static amber-bordered panel: "BAH 2026 — TEMPORAL FRAME INTERPOLATION / TEAM LEAD // TERMINAL VELOCITY"). Panels fade-up staggered 0.7–1.0s after load. Value type: 40px mono 600.
- **Systems grid**: 4 panels (SYS.01 LANGUAAGES → SYS.04 IN TRAINING), each with status dot (green = proficient, amber pulsing = learning). Scroll-reveal, staggered.
- **Mission preview**: 3 clickable cards (codename, status chip, 21px title, one-liner, tag chips). Hover: `translateY(-4px)` + amber border. "FULL LOG →" link.

### 2. Mission Log `/missions`
Stacked full-width cards, same anatomy as preview cards plus date range in the codename line. Statuses: IN PROGRESS (amber chip), COMPLETE (green chip).

### 3. Mission Detail `/missions/[slug]` — 3 instances
Template: back link → codename → H1 (`clamp(32px,4.5vw,56px)`) → status chip + date + role → numbered sections `01 // BRIEFING`, `02 // APPROACH` (bullets), `03 // TELEMETRY` (metric panels, 36px mono values — currently "—" AWAITING FINAL RUN placeholders for PSNR/SSIM and paper figures), `04 // LOG`, `05 // LINKS`. Section labels: 12px amber mono. All copy is final — take verbatim from the HTML.
Slugs: `bah` (TV-01 Terminal Velocity), `aging` (SG-01 Surrogate), `farm` (AG-01 Greenfield).

### 4. Crew `/crew`
Circular photo slot (150px) + two bio paragraphs (17px/1.75) → TRAINING LOG timeline (rows: 12px mono timestamp col 96px + 15px entry, hairline dividers, "NOW" row in amber) → OFF-DUTY panel: wildlife photo (full-width, 400px) under a **spotlight cursor-reveal**: dark overlay `rgba(10,11,13,0.94)` with a 150px radial-gradient hole following the cursor; caption "CAM.01 // SPOTLIGHT SCAN ACTIVE".

### 5. Transmit `/transmit`
Two-column grid: **Direct channels** — list rows CH.01 EMAIL (ykedarvijay@gmail.com), CH.02 LINKEDIN (linkedin.com/in/kedar-vijay-a8b966326), CH.03 GITHUB (github.com/Hopper543); hover: faint amber background. **Send transmission form** — CALLSIGN / FREQUENCY / MESSAGE fields (dark inputs, amber focus border), amber submit button, status line with pulsing dot ("AWAITING TRANSMISSION" → scrambles to "TRANSMISSION RECEIVED — WILL RESPOND ON THIS CHANNEL"). Prototype form is visual-only; wire to a real endpoint (e.g. Formspree/serverless).

### Starfield background (all pages)
Full-viewport `<canvas>` at `z-index:0` (`position:fixed`, pointer-events none), content above at `z-index:1`. Three depth layers: far (90 stars, r≈0.8, alpha 0.3, drift 0.03px/frame), mid (60, r≈1.3, alpha 0.5, 0.07), near (34, r≈2.0, alpha 0.75, 0.13). Stars drift left→right and wrap; ~40% twinkle (opacity sine cycle, 2–5s random period/phase). Star color `#F2F0EB`. rAF-driven, regenerated on resize. **Warp mode** (post-launch arrival): stars additionally move downward at ~90× drift speed, rendered as vertical streaks (length ∝ speed × warp factor), quadratic decay over 2s. `prefers-reduced-motion`: single static draw, no drift/twinkle/warp.

### Rocket launch + progress system
- **Launch sequence** (once per session, sessionStorage `mc_launch_done`, ~5s): full-screen overlay → 4 boot lines scramble-type (~220ms each) → amber glowing countdown `5…1 → IGNITION` (440ms/step, 56px, text-shadow glow). At IGNITION (t=0): +500ms engine flame ignites (two layered CSS flames: 42×134px amber plume `#FFF6D8→#FFB000→orange`, 17×74px white core, 0.09–0.12s flicker keyframes) + ground flash (radial ellipse, `igniteGlow` 1.3s scale 0.4→1.7) + 6 smoke puffs bursting left/right (blurred circles, translate ±90px + scale 1.9 + fade, 1–1.5s) + screen shake (±3px, 0.18s ×5); +880ms rocket lifts `translateY(-140vh)` over 1.6s accelerating `cubic-bezier(0.5,0,0.75,0.35)`.
- **Launch rocket**: 96×192px SVG (white body, amber fins + porthole, grey nozzle) on a launchpad: platform bar, two skewed struts, 178px gantry tower with two crossbars.
- **Launch → hero transition**: at t+1950ms hero content mounts fresh (replaying word blur-in + staggered stat panels) and slides up from below (`pageArrive`: translateY(55vh)→0 over 1.4s ease-out) while the overlay crossfades out over 0.8s; simultaneously the starfield enters **warp**: stars streak downward as vertical lines (near layer fastest, length ∝ speed) decelerating over 2s back to drift; the persistent rocket rises in from below the viewport (1.6s ease-out). Result: one continuous ascent.
- **Persistent rocket**: fixed at `left:50%`, `z-index:15`, pointer-events none, 46×100px SVG with flickering exhaust + amber glow drop-shadow (scale 0.62 below 768px). Vertical position = site progress: `progress = (pageIndex + scrollFrac) / 5` with page order home→missions→detail→crew→transmit; `y = 170 + progress × (vh + 260)` from below-viewport baseline; 1.6s `cubic-bezier(0.22,1,0.36,1)` transform transition (Framer Motion: `useScroll` + `useSpring`). On Transmit past 55% scroll it exits the top of the viewport. Reduced motion: launch skipped, rocket static.

### Shared chrome
- **Nav bar** (fixed, 60px): brand `KV//MISSION CONTROL`; links `01 // MISSIONS`, `02 // CREW`, `03 // TRANSMIT` (12px mono, amber underline slides in on hover); right: live clock (HH:MM:SS IST, 1s tick) + pulsing amber dot + "SYSTEMS NOMINAL". Transparent at top; gains `rgba(10,11,13,0.8)` + `backdrop-blur(14px)` + bottom hairline after 40px scroll (0.35s opacity fade). **Mobile (<768px)**: links collapse behind a pill "MENU ≡" button; panel expands via `grid-template-rows: 0fr → 1fr` (0.35s), glass background, clock moves inside, closes on navigation.
- **Footer signal strip**: UTC timestamp · rotating status message (4s cycle: "ACTIVE: BAH 2026…", "PARALLEL OP: FLIPKART GRID 8.0", "STATUS: ML SPECIALIZATION IN PROGRESS") · GITHUB / LINKEDIN / EMAIL links.
- Boot-line copy (launch overlay): INITIALIZING TELEMETRY / LOADING MISSION ARCHIVE / ESTABLISHING UPLINK / LAUNCH SYSTEMS ARMED.

## Interactions & Behavior
- **Character scramble**: left-to-right resolve, random chars from `!<>-_\/[]{}=+*^?#@%&`, rAF-driven; used for boot lines, hero tagline (900ms), form status.
- **Count-up**: cubic ease-out, 1200ms, 0 → fetched value.
- **Scroll reveals**: IntersectionObserver (threshold 0.12, once), elements start `opacity:0; translateY(18px)`, reveal staggered 90ms per item in viewport order. Applied to: systems panels, mission cards, timeline rows, telemetry panels. (Framer Motion equivalent: `whileInView` + `viewport={{ once: true }}` + staggerChildren 0.09.)
- **Card hover**: `translateY(-4px)` (−3px on log rows) + border → `rgba(255,176,0,0.55)`, 0.25s.
- **Page transitions**: content fades up 0.4s on route change; use `AnimatePresence` crossfade in production. Scroll resets to top.
- **`prefers-reduced-motion`**: all animations/transitions disabled; boot skipped; scramble/count-up snap to final; spotlight overlay removed; reveals shown instantly.

## State Management
- Route/page state (router in production), mobile `menuOpen`, `scrolled` (Y > 40), live clock (1s interval), footer message index (4s interval), fetch results + loading/error per source, form status, spotlight cursor `{x, y, active}`.

## Data Fetching (graceful fallbacks required)
- GitHub: `GET https://api.github.com/users/Hopper543` → `public_repos`; `GET .../events/public` → latest PushEvent commit message (truncate 52 chars) + date. Failure → value "—", sublabel "GITHUB // UPLINK FAILED".
- LeetCode: `GET https://leetcode-stats-api.herokuapp.com/Hopper543` → `totalSolved`; fallback `https://alfa-leetcode-api.onrender.com/Hopper543/solved`; failure → "—", "LEETCODE // UPLINK FAILED".
- Never show a broken state: loading sublabels read "ACQUIRING…".

## Assets
No image assets shipped — two user-supplied photos needed: a headshot (circle, Crew) and a wildlife photograph (spotlight panel). Fonts from Google Fonts (Space Grotesk, JetBrains Mono).

## Open Items (fill before launch)
- Real PSNR/SSIM figures (BAH mission) and surrogate-paper metrics — telemetry panels currently show "—".
- Per-project GitHub repo links (all currently point to the profile).
- Verify skills-grid contents with the owner.

## Files
- `Mission Control Portfolio.dc.html` — complete design reference (markup, inline styles, and all behavior logic in the trailing script)
- `image-slot.js` — prototype-only image placeholder component (do not port)
