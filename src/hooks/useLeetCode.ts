import { useEffect, useState } from 'react'
import { profile } from '../data/content'

export interface LeetCodeData {
  totalSolved: number
  easy: number
  medium: number
  hard: number
  /** unix-seconds (UTC midnight) -> number of submissions that day */
  calendar: Record<string, number>
}

const USER = profile.leetcodeUser
let cache: Promise<LeetCodeData | null> | null = null

async function getJson(url: string): Promise<any> {
  const ctrl = new AbortController()
  const t = window.setTimeout(() => ctrl.abort(), 9000)
  try {
    const r = await fetch(url, { signal: ctrl.signal })
    if (!r.ok) throw new Error(String(r.status))
    return await r.json()
  } finally {
    window.clearTimeout(t)
  }
}

const parseCal = (c: unknown): Record<string, number> => {
  if (!c) return {}
  if (typeof c === 'string') {
    try {
      return JSON.parse(c)
    } catch {
      return {}
    }
  }
  return c as Record<string, number>
}

async function load(): Promise<LeetCodeData | null> {
  // 1) Our own Vercel serverless function (api/leetcode.js): most reliable once deployed.
  try {
    const d = await getJson('/api/leetcode')
    if (d && d.calendar) return d as LeetCodeData
  } catch {
    /* try next */
  }
  // 2) Public community APIs (best effort, used while running locally).
  try {
    const d = await getJson(`https://leetcode-stats-api.herokuapp.com/${USER}`)
    if (d && d.status === 'success') {
      return {
        totalSolved: d.totalSolved ?? 0,
        easy: d.easySolved ?? 0,
        medium: d.mediumSolved ?? 0,
        hard: d.hardSolved ?? 0,
        calendar: parseCal(d.submissionCalendar),
      }
    }
  } catch {
    /* try next */
  }
  try {
    const [s, c] = await Promise.all([
      getJson(`https://alfa-leetcode-api.onrender.com/${USER}/solved`),
      getJson(`https://alfa-leetcode-api.onrender.com/${USER}/calendar`),
    ])
    return {
      totalSolved: s.solvedProblem ?? 0,
      easy: s.easySolved ?? 0,
      medium: s.mediumSolved ?? 0,
      hard: s.hardSolved ?? 0,
      calendar: parseCal(c.submissionCalendar),
    }
  } catch {
    return null
  }
}

export function useLeetCode() {
  const [data, setData] = useState<LeetCodeData | null>(null)
  const [loading, setLoading] = useState(true)
  const [tick, setTick] = useState(0)

  const retry = () => {
    cache = null
    setLoading(true)
    setTick((t) => t + 1)
  }

  useEffect(() => {
    let alive = true
    if (!cache) {
      cache = load().then((r) => {
        if (!r) cache = null // allow a retry on next mount
        return r
      })
    }
    cache.then((r) => {
      if (!alive) return
      setData(r)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [tick])

  return { data, loading, retry }
}
