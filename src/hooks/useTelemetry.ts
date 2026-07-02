import { useEffect, useState } from 'react'
import { countUp, pad } from '../lib/effects'

const GH_USER = 'Hopper543'

export interface Telemetry {
  repos: string
  ghSub: string
  solved: string
  lcSub: string
  commitMsg: string
  commitDate: string
}

/**
 * Live console stats: GitHub repo count, latest commit, LeetCode solved.
 * Every source degrades gracefully — loading shows "ACQUIRING…", failure
 * shows "—" with an UPLINK FAILED sublabel, never a broken state.
 */
export function useTelemetry(): Telemetry {
  const [t, setT] = useState<Telemetry>({
    repos: '0',
    ghSub: 'GITHUB // ACQUIRING…',
    solved: '0',
    lcSub: 'LEETCODE // ACQUIRING…',
    commitMsg: 'ACQUIRING…',
    commitDate: '—',
  })

  useEffect(() => {
    let alive = true
    const cancels: Array<() => void> = []
    const patch = (p: Partial<Telemetry>) => {
      if (alive) setT((prev) => ({ ...prev, ...p }))
    }

    fetch(`https://api.github.com/users/${GH_USER}`)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d.public_repos !== 'number') throw new Error('bad payload')
        patch({ ghSub: 'GITHUB // PUBLIC — LIVE' })
        cancels.push(countUp(d.public_repos, 1200, (v) => patch({ repos: v })))
      })
      .catch(() => patch({ repos: '—', ghSub: 'GITHUB // UPLINK FAILED' }))

    fetch(`https://api.github.com/users/${GH_USER}/events/public`)
      .then((r) => r.json())
      .then((evs) => {
        const push = (Array.isArray(evs) ? evs : []).find(
          (e) => e.type === 'PushEvent' && e.payload?.commits?.length,
        )
        if (!push) throw new Error('no push events')
        const c = push.payload.commits[push.payload.commits.length - 1]
        let msg = (c.message || '').split('\n')[0]
        if (msg.length > 52) msg = msg.slice(0, 52) + '…'
        const d = new Date(push.created_at)
        patch({
          commitMsg: `"${msg}"`,
          commitDate: `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} — LIVE`,
        })
      })
      .catch(() => patch({ commitMsg: '—', commitDate: 'NO RECENT PUSH SIGNAL' }))

    const leetcodeFail = () =>
      patch({ solved: '—', lcSub: 'LEETCODE // UPLINK FAILED' })
    const applySolved = (n: unknown) => {
      if (typeof n !== 'number') throw new Error('bad payload')
      patch({ lcSub: 'LEETCODE // LIVE' })
      cancels.push(countUp(n, 1200, (v) => patch({ solved: v })))
    }
    fetch(`https://leetcode-stats-api.herokuapp.com/${GH_USER}`)
      .then((r) => r.json())
      .then((d) => applySolved(d.totalSolved))
      .catch(() =>
        fetch(`https://alfa-leetcode-api.onrender.com/${GH_USER}/solved`)
          .then((r) => r.json())
          .then((d) => applySolved(d.solvedProblem ?? d.totalSolved))
          .catch(leetcodeFail),
      )

    return () => {
      alive = false
      cancels.forEach((c) => c())
    }
  }, [])

  return t
}
