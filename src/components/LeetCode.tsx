import { useMemo, useState } from 'react'
import { profile } from '../data/content'
import { useLeetCode } from '../hooks/useLeetCode'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconArrowUpRight } from './ui/Icons'

const LEVELS = [
  'rgba(242,236,225,0.07)',
  'rgba(47,107,255,0.30)',
  'rgba(47,107,255,0.52)',
  'rgba(47,107,255,0.76)',
  '#2F6BFF',
]
const level = (n: number) => (n <= 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4)
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAY_MS = 86400000

interface Cell {
  date: Date
  count: number
  future: boolean
}

function buildGrid(calendar: Record<string, number>) {
  // LeetCode timestamps are UTC midnights -> key them by YYYY-MM-DD (UTC)
  const byDay = new Map<string, number>()
  Object.entries(calendar).forEach(([ts, c]) => {
    const key = new Date(Number(ts) * 1000).toISOString().slice(0, 10)
    byDay.set(key, (byDay.get(key) ?? 0) + Number(c))
  })

  const now = new Date()
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const rawStart = today - 364 * DAY_MS
  const start = rawStart - new Date(rawStart).getUTCDay() * DAY_MS // back to Sunday

  const weeks: Cell[][] = []
  let total = 0
  let active = 0
  let best = 0
  let run = 0
  for (let t = start; t <= today + (6 - new Date(today).getUTCDay()) * DAY_MS; ) {
    const week: Cell[] = []
    for (let d = 0; d < 7; d++, t += DAY_MS) {
      const date = new Date(t)
      const future = t > today
      const count = future ? 0 : byDay.get(date.toISOString().slice(0, 10)) ?? 0
      if (!future && t >= rawStart) {
        total += count
        if (count > 0) {
          active++
          run++
          best = Math.max(best, run)
        } else run = 0
      }
      week.push({ date, count, future })
    }
    weeks.push(week)
  }
  // current streak (counting back from today, allowing an empty today)
  let current = 0
  for (let t = today; t >= rawStart; t -= DAY_MS) {
    const c = byDay.get(new Date(t).toISOString().slice(0, 10)) ?? 0
    if (c > 0) current++
    else if (t !== today) break
  }
  return { weeks, total, active, best, current }
}

const fmtDate = (d: Date) =>
  `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`

export default function LeetCode() {
  const { data, loading, retry } = useLeetCode()
  const [hover, setHover] = useState<string>('')
  const grid = useMemo(() => buildGrid(data?.calendar ?? {}), [data])

  const monthLabels = grid.weeks.map((w, i) => {
    const first = w[0].date
    const prev = i > 0 ? grid.weeks[i - 1][0].date : null
    return !prev || prev.getUTCMonth() !== first.getUTCMonth() ? MONTHS[first.getUTCMonth()] : ''
  })

  const stats = [
    { label: 'SOLVED', value: data ? data.totalSolved : '—' },
    { label: 'SUBMISSIONS · 1 YEAR', value: data ? grid.total : '—' },
    { label: 'ACTIVE DAYS', value: data ? grid.active : '—' },
    { label: 'LONGEST STREAK', value: data ? `${grid.best}d` : '—' },
  ]

  return (
    <section id="leetcode" className="container-x py-24 lg:py-32">
      <SectionLabel left="07 / LEETCODE" right="LIVE FROM MY PROFILE" />

      <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.92]">
            Code
            <br />
            <span className="text-accent">every day.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="max-w-sm">
          <p className="text-muted">
            Every square is a day: how many LeetCode problems I submitted, month by month. Consistency beats intensity.
          </p>
          <a
            href={profile.socials.leetcode}
            target="_blank"
            rel="noreferrer noopener"
            className="btn-ghost mt-5"
          >
            @{profile.leetcodeUser} <IconArrowUpRight />
          </a>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <div className="rounded-[2rem] border border-cream/10 bg-ink-2 p-5 sm:p-8">
          <dl className="grid grid-cols-2 gap-6 border-b border-cream/10 pb-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-5xl leading-none text-cream">{loading ? '…' : s.value}</dd>
              </div>
            ))}
          </dl>

          {data && (
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span className="text-[#5ec27b]">EASY {data.easy}</span> · <span className="text-[#f0b429]">MEDIUM {data.medium}</span> ·{' '}
              <span className="text-[#ff6161]">HARD {data.hard}</span>
              {grid.current > 0 && <span className="ml-3 text-cream">🔥 {grid.current}-DAY STREAK</span>}
            </p>
          )}

          {/* heatmap */}
          <div className="mt-6 overflow-x-auto pb-2">
            <div
              className="grid min-w-[760px] gap-[3px]"
              style={{ gridTemplateColumns: `2rem repeat(${grid.weeks.length}, minmax(0, 1fr))` }}
              role="img"
              aria-label="LeetCode submission calendar for the last 12 months"
            >
              {monthLabels.map((m, i) =>
                m ? (
                  <span
                    key={`m${i}`}
                    className="whitespace-nowrap font-mono text-[10px] uppercase leading-none text-muted"
                    style={{ gridColumn: i + 2, gridRow: 1 }}
                  >
                    {m}
                  </span>
                ) : null,
              )}
              {[1, 3, 5].map((d) => (
                <span
                  key={`d${d}`}
                  className="flex items-center font-mono text-[9px] uppercase text-muted"
                  style={{ gridColumn: 1, gridRow: d + 2 }}
                >
                  {DAYS[d]}
                </span>
              ))}
              {grid.weeks.map((w, wi) =>
                w.map((c, di) => {
                  const label = `${c.count} submission${c.count === 1 ? '' : 's'} on ${fmtDate(c.date)}`
                  return (
                    <span
                      key={`${wi}-${di}`}
                      title={c.future ? undefined : label}
                      onMouseEnter={() => !c.future && setHover(label)}
                      onMouseLeave={() => setHover('')}
                      className="aspect-square rounded-[3px] transition-transform hover:scale-125"
                      style={{
                        gridColumn: wi + 2,
                        gridRow: di + 2,
                        background: c.future ? 'transparent' : LEVELS[level(c.count)],
                      }}
                    />
                  )
                }),
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="min-h-[1rem] text-cream" aria-live="polite">
              {loading ? (
                'Loading live data…'
              ) : !data ? (
                <>
                  Live data could not load.{' '}
                  <button type="button" onClick={retry} className="text-accent underline underline-offset-4">
                    Try again
                  </button>
                </>
              ) : (
                hover || 'Hover a square for details'
              )}
            </span>
            <span className="flex items-center gap-1.5">
              Less
              {LEVELS.map((l, i) => (
                <span key={i} className="h-[11px] w-[11px] rounded-[3px]" style={{ background: l }} />
              ))}
              More
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
