// Vercel serverless function: GET /api/leetcode
// Reads your PUBLIC LeetCode stats server-side (the browser cannot call LeetCode directly because of CORS).
// If you change your LeetCode username, change it here AND in src/data/content.ts.
const USER = 'Jaykishan0711'

const QUERY = `
query userStats($u: String!, $y: Int) {
  matchedUser(username: $u) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar(year: $y) { streak totalActiveDays submissionCalendar }
  }
}`

async function gql(year) {
  const r = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      Origin: 'https://leetcode.com',
      'User-Agent': 'Mozilla/5.0 (compatible; portfolio-stats)',
    },
    body: JSON.stringify({ query: QUERY, variables: { u: USER, y: year } }),
  })
  if (!r.ok) throw new Error('LeetCode responded ' + r.status)
  const j = await r.json()
  return j && j.data ? j.data.matchedUser : null
}

export default async function handler(req, res) {
  try {
    const year = new Date().getUTCFullYear()
    const [now, prev] = await Promise.all([gql(year), gql(year - 1)])
    if (!now && !prev) {
      res.status(404).json({ error: 'user not found' })
      return
    }
    const calendar = {}
    for (const m of [prev, now]) {
      if (!m || !m.userCalendar || !m.userCalendar.submissionCalendar) continue
      Object.assign(calendar, JSON.parse(m.userCalendar.submissionCalendar))
    }
    const base = now || prev
    const nums = (base.submitStatsGlobal && base.submitStatsGlobal.acSubmissionNum) || []
    const pick = (d) => (nums.find((n) => n.difficulty === d) || {}).count || 0

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400')
    res.status(200).json({
      totalSolved: pick('All'),
      easy: pick('Easy'),
      medium: pick('Medium'),
      hard: pick('Hard'),
      calendar,
    })
  } catch (e) {
    res.status(502).json({ error: 'failed to load LeetCode stats' })
  }
}
