import {
  about,
  achievements,
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from '../data/content'

export interface Answer {
  text: string
  link?: { label: string; href: string }
}

// short words (hi, cv, win...) must match as whole words, otherwise "this" would match "hi"
const has = (q: string, words: string[]) =>
  words.some((w) => (w.length <= 3 ? new RegExp(`\\b${w}\\b`).test(q) : q.includes(w)))

/**
 * No API, no AI calls: simple keyword matching.
 * Every answer is built from content.ts, so it can never say anything wrong about Jay.
 */
export function answer(question: string): Answer {
  const q = question.toLowerCase().trim()
  const first = profile.firstName

  if (has(q, ['hackathon', 'win', 'award', 'achievement', 'rank', 'bytexl', 'prize'])) {
    return {
      text: `No hackathon wins yet, ${first} is getting ready for the first ones. So far: ${achievements
        .map((a) => `${a.title} (${a.line})`)
        .join(' ')}`,
      link: { label: 'See achievements', href: '#achievements' },
    }
  }
  if (has(q, ['leetcode', 'dsa', 'coding problem', 'streak', 'graph', 'heatmap'])) {
    return {
      text: `${first} practises DSA on LeetCode (@${profile.leetcodeUser}). The live submission graph is on this page.`,
      link: { label: 'See LeetCode activity', href: '#leetcode' },
    }
  }
  if (has(q, ['cv', 'resume', 'résumé', 'download'])) {
    return {
      text: 'You can download an ATS-friendly CV as a PDF. It is generated from the same data as this portfolio, so it is always up to date.',
      link: { label: 'Go to CV download', href: '#resume' },
    }
  }
  if (has(q, ['project', 'built', 'build', 'made', ...projects.map((p) => p.name.toLowerCase())])) {
    return {
      text: `${first}'s projects are on the way: ${projects
        .map((p) => `${p.name} (${p.subtitle})`)
        .join(', ')}. Full case studies will be added here soon.`,
      link: { label: 'See projects', href: '#projects' },
    }
  }
  if (has(q, ['skill', 'tech', 'stack', 'language', 'tool', 'know'])) {
    return {
      text: `Skills: ${skillGroups.map((g) => `${g.name} (${g.tools.join(', ')})`).join('; ')}.`,
      link: { label: 'See skills', href: '#skills' },
    }
  }
  if (has(q, ['experience', 'work', 'job', 'intern', 'team', 'code vortex', 'vortex'])) {
    const e = experience[0]
    return {
      text: `${e.role} at ${e.org}, ${e.place} (${e.period}). ${e.bullets[0]}`,
      link: { label: 'See journey', href: '#journey' },
    }
  }
  if (has(q, ['study', 'college', 'cgpa', 'education', 'university', 'gla', 'degree', 'school', 'percentage', 'class'])) {
    return {
      text: education.map((e) => `${e.degree} at ${e.school} (${e.years}, ${e.score})`).join('. ') + '.',
      link: { label: 'See education', href: '#how' },
    }
  }
  if (has(q, ['certif', 'course', 'workshop'])) {
    return { text: `Certifications: ${certifications.join('; ')}.`, link: { label: 'See journey', href: '#journey' } }
  }
  if (has(q, ['contact', 'email', 'mail', 'hire', 'reach', 'touch', 'phone', 'instagram', 'linkedin', 'github', 'social'])) {
    return {
      text: `The best way to reach ${first} is email: ${profile.email}. LinkedIn, GitHub, LeetCode and Instagram links are in the Contact section.`,
      link: {
        label: 'Write an email',
        href: `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}`,
      },
    }
  }
  if (has(q, ['where', 'city', 'location', 'live', 'time zone', 'timezone', 'based'])) {
    return { text: `${first} is based in ${profile.city} (${profile.timezone}).`, link: { label: 'About', href: '#about' } }
  }
  if (has(q, ['who', 'about', 'hi', 'hello', 'hey', 'name', 'yourself'])) {
    return {
      text: `${profile.name} is a ${profile.role.toLowerCase()} from ${profile.city}. ${about.paragraph.split('. ')[0]}.`,
      link: { label: 'Read about', href: '#about' },
    }
  }
  return {
    text: 'I only know what\'s on this page. Try asking about projects, achievements, skills, education, LeetCode or how to get in touch.',
  }
}
