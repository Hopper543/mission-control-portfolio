# KV // Mission Control — Portfolio

Multi-page portfolio for **Y. Kedar Vijay Reddy**, styled as a satellite mission-operations console. Built with **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**, recreated from the Claude Design handoff in [`design/`](design/).

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
```

## Pages

| Route | Screen |
|---|---|
| `/` | Mission Control — hero telemetry, systems grid, mission preview |
| `/missions` | Mission Log — all projects |
| `/missions/:slug` | Mission Detail — `bah`, `aging`, `farm` |
| `/crew` | About — bio, training-log timeline, spotlight wildlife photo |
| `/transmit` | Contact — direct channels + transmission form |

Plus: once-per-session rocket launch boot sequence, parallax starfield with post-launch warp, and a persistent rocket that tracks scroll progress across the site. All animation respects `prefers-reduced-motion`.

## Contact form (Formspree)

The Transmit form posts to Formspree. To make it live:

1. Create a free form at [formspree.io](https://formspree.io) (deliver to `ykedarvijay@gmail.com`).
2. Copy the form ID from the endpoint URL (`https://formspree.io/f/YOUR_ID`).
3. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ID=YOUR_ID` (set the same variable in your hosting dashboard when deploying).

Without the ID the form runs in demo mode (shows success, sends nothing, logs a console warning).

## Live stats

The hero fetches at runtime, all with graceful fallbacks:

- GitHub repo count + latest commit — `api.github.com/users/Hopper543`
- LeetCode solved — `leetcode-stats-api.herokuapp.com`, falling back to `alfa-leetcode-api.onrender.com`

## Photos

Drop two images into `public/images/` (placeholders render until then):

- `operator.jpg` — headshot (shown as a 150px circle on Crew)
- `wildlife.jpg` — wildlife shot (spotlight panel on Crew)

## Still open (from the design handoff)

- Real PSNR/SSIM figures for the BAH mission and surrogate-paper metrics (telemetry panels show "—").
- Per-project GitHub repo links (all currently point to the profile).

## Deploying

Static site — Vercel/Netlify/GitHub Pages all work. For SPA routing, make sure unknown paths rewrite to `index.html` (Vercel/Netlify do this with a one-line config; both auto-detect Vite).
