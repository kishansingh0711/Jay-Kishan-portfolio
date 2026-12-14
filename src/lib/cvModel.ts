import { achievements, certifications, cv, education, experience, profile, projects, skillGroups } from '../data/content'

/**
 * One plain-text model of the CV, built ONLY from content.ts.
 * The on-page preview and the downloadable PDF both read it, so a change in
 * content.ts changes the website and the CV together.
 */
export function buildCvModel() {
  const contact = [
    profile.email,
    ...(profile.showPhone ? [profile.phone] : []),
    profile.city,
  ]
  const realProjects = projects.filter((p) => !p.comingSoon)

  return {
    name: profile.name.toUpperCase(),
    headline: cv.headline,
    contact,
    summary: cv.summary,
    education: education.map((e) => ({
      title: `${e.degree} - ${e.school}`,
      period: e.years,
      detail: `${e.place} | ${e.score}`,
    })),
    skills: skillGroups.map((g) => ({ label: g.name, items: g.tools.join(', ') })),
    experience: experience.map((e) => ({
      title: `${e.role}, ${e.org}`,
      period: e.period,
      place: e.place,
      bullets: e.bullets,
    })),
    projects: realProjects.map((p) => ({
      title: `${p.name} - ${p.subtitle}`,
      detail: p.description,
      tech: p.tech.join(', '),
    })),
    achievements: achievements.map((a) => `${a.title} (${a.date}), ${a.venue}: ${a.line}`),
    certifications,
    interests: cv.interests,
    links: [
      { label: 'Portfolio', url: profile.site },
      { label: 'LinkedIn', url: profile.socials.linkedin },
      { label: 'GitHub', url: profile.socials.github },
      { label: 'LeetCode', url: profile.socials.leetcode },
      { label: 'byteXL', url: profile.socials.bytexl },
    ],
  }
}

export type CvModel = ReturnType<typeof buildCvModel>
