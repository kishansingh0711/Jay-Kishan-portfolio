/**
 * ALL the text of the portfolio lives in this ONE file.
 * Change something here and the website, the chatbot AND the downloadable
 * ATS CV all update together after you push to GitHub (Vercel redeploys).
 */

export interface Education {
  degree: string
  years: string
  school: string
  place: string
  score: string
}
export interface Experience {
  role: string
  org: string
  place: string
  period: string
  bullets: string[]
}
export interface Photo {
  src: string
  caption: string
}
export interface Achievement {
  id: string
  title: string
  badge: string
  date: string
  venue: string
  line: string
  link?: string
  photos: Photo[] // TODO: add your certificate / photos in public/images and list them here
}
export interface CaseStudy {
  problem: string
  built: string
  role: string
  results: string
}
export interface Project {
  id: string
  name: string
  subtitle: string
  badge: string
  description: string
  tech: string[]
  github: string | null // TODO: add the GitHub repo link, or "private"
  live?: string
  preview: string | null // TODO: /images/project-1.webp  (screenshot) or a .mp4 path
  comingSoon: boolean
  caseStudy: CaseStudy
}
export interface SkillGroup {
  name: string
  desc: string
  tools: string[]
}
export interface StoryStep {
  word: string
  label: string
  line: string
  cards: { title: string; lines: string[] }[]
}
export interface JourneyItem {
  category: 'EDUCATION' | 'EXPERIENCE' | 'LEADERSHIP' | 'HACKATHONS'
  years: string
  title: string
  place: string
  detail: string
}

/* ------------------------------------------------------------------ */
/* PROFILE                                                             */
/* ------------------------------------------------------------------ */
export const profile = {
  name: 'Jay Kishan',
  firstName: 'Jay',
  lastName: 'Kishan',
  initials: 'JK.',
  heroWord: 'DEVELOPER',
  role: 'AI / Developer & CSE AIML Student',
  cornerLeft: ['AI / DEVELOPER', 'CSE AIML STUDENT'],
  city: 'Mathura, India',
  cityLabel: 'MATHURA, INDIA',
  timezone: 'Asia/Kolkata',
  tzLabel: 'IST',
  tagline:
    'B.Tech CSE (AI/ML) student at GLA University building clean web products and growing in AI, one commit at a time.',
  heroLine: 'Turning ideas into clean, useful products.',
  email: 'kishansingh70111@gmail.com',
  phone: '9762302742',
  showPhone: false, // set true if you want the phone number inside the downloadable CV
  photo: '/images/me-cutout.webp',
  site: 'https://jaykishan27.vercel.app',
  leetcodeUser: 'Jaykishan0711',
  socials: {
    linkedin: 'https://www.linkedin.com/in/jay-kishan-singh',
    github: 'https://github.com/kishansingh0711',
    instagram: 'https://instagram.com/Kishan_singh0.11',
    leetcode: 'https://leetcode.com/u/Jaykishan0711/',
    bytexl: 'https://app.bytexl.ai/@jaykishan11',
  },
}

export const heroStats = [
  { value: '576', label: 'BYTEXL SCORE' },
  { value: '618', label: 'RANK · GLA UNIVERSITY' },
  { value: '2030', label: 'B.TECH CSE · AI/ML BATCH' },
]

export const marquee = [
  'AI / DEVELOPER',
  'CSE AIML STUDENT',
  'BYTEXL SCORE 576',
  'RANK 618 · GLA UNIVERSITY',
  'TECH TEAM · CODE VORTEX',
  'SOLVING ON LEETCODE',
  'OPEN TO HACKATHONS',
]

/* ------------------------------------------------------------------ */
/* ABOUT                                                               */
/* ------------------------------------------------------------------ */
export const about = {
  // words wrapped in *asterisks* are highlighted in accent-blue italic serif
  sentence:
    "I'm *Jay Kishan*, a B.Tech CSE (AI/ML) student who builds clean *web experiences*, solves problems on *LeetCode* and keeps levelling up in *AI & ML*.",
  paragraph:
    "I'm in my first year at GLA University, Mathura, strengthening my computer-science fundamentals while building real things with JavaScript, TypeScript, React and Node.js. I'm part of the technical team at Code Vortex, practise DSA on LeetCode, and I'm getting ready for my first hackathons. I like problems that people actually face, and products that feel simple to use.",
  info: [
    { label: 'BASED IN', value: 'Mathura, India' },
    { label: 'STUDYING', value: 'B.Tech CSE (AI/ML) · GLA University' },
    { label: 'LANGUAGES', value: 'Hindi · English' },
    { label: 'BYTEXL SCORE', value: '576 · Rank 618' },
  ],
}

/* ------------------------------------------------------------------ */
/* NUMBERS (value 'leetcode' is filled live from your LeetCode profile) */
/* ------------------------------------------------------------------ */
export interface NumberStat {
  value: number | string
  prefix?: string
  suffix?: string
  decimals?: number
  desc: string
  live?: 'leetcode'
}
export const numbers: NumberStat[] = [
  { value: 576, desc: 'byteXL score, verified in Python & Web Development' },
  { value: 618, prefix: '#', desc: 'Rank among GLA University students on byteXL' },
  { value: 0, live: 'leetcode', desc: 'Problems solved on LeetCode (live from my profile)' },
  { value: 74.8, suffix: '%', decimals: 1, desc: 'Class 12th percentage' },
  { value: 80.33, suffix: '%', decimals: 2, desc: 'Class 10th percentage' },
]

/* ------------------------------------------------------------------ */
/* THINK -> BUILD -> SHIP                                              */
/* ------------------------------------------------------------------ */
export const story: StoryStep[] = [
  {
    word: 'THINK',
    label: '01 / START WITH THE PROBLEM',
    line: "Understand who it's for and what it must solve, before writing a single line of code.",
    cards: [
      { title: 'problem.md', lines: ['Who is this for?', 'What must it solve?'] },
      { title: 'users.txt', lines: ['Students', 'Beginners', 'Real people'] },
      { title: 'scope.ts', lines: ['MVP first', 'Then polish'] },
      { title: 'notes', lines: ['Simple > clever', 'Useful > fancy'] },
    ],
  },
  {
    word: 'BUILD',
    label: '02 / FRONTEND, API, DATABASE',
    line: 'React and TypeScript for the interface, Node.js and REST APIs for the logic, PostgreSQL for the data.',
    cards: [
      { title: 'App.tsx', lines: ['<Hero />', '<Projects />'] },
      { title: 'server.js', lines: ['app.get("/api")', 'res.json(data)'] },
      { title: 'schema.sql', lines: ['CREATE TABLE users', '(id, name, email)'] },
      { title: 'stack', lines: ['React · TypeScript', 'Node.js · PostgreSQL'] },
    ],
  },
  {
    word: 'SHIP',
    label: '03 / TEST, DEPLOY, IMPROVE',
    line: 'Test it, put it online, listen to feedback, then make it better. Learning in public, one commit at a time.',
    cards: [
      { title: 'terminal', lines: ['$ npm run build', '✓ built in 4s'] },
      { title: 'git', lines: ['$ git push origin main', 'Vercel deploying...'] },
      { title: 'status', lines: ['● Live', 'Fast on mobile'] },
      { title: 'next.md', lines: ['Feedback → fixes', 'Ship again'] },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* ACHIEVEMENTS (honest + small for now, add more as you win them)     */
/* ------------------------------------------------------------------ */
export const achievementsIntro = {
  heading: ['TRACK /', 'RECORD.'],
  line: 'Just getting started: a strong first-semester rank, a tech-team role, and hackathons next on the list.',
}
export const achievements: Achievement[] = [
  {
    id: 'bytexl',
    title: 'byteXL Rank 618',
    badge: 'RANK 618',
    date: '2026',
    venue: 'GLA University, Mathura',
    line: 'Scored 576 on byteXL and earned verified skill badges in Python and Web Development.',
    link: profile.socials.bytexl,
    photos: [], // TODO: add { src: '/images/bytexl-1.webp', caption: 'byteXL profile' }
  },
  {
    id: 'codevortex',
    title: 'Code Vortex Workshop',
    badge: 'CERTIFICATE',
    date: 'Nov 2026',
    venue: 'Mathura, Uttar Pradesh',
    line: 'Participation certificate for the Code Vortex LinkedIn workshop, shared on LinkedIn.',
    link: 'https://lnkd.in/p/gdQpgJGK',
    photos: [], // TODO: add your certificate image here
  },
]

/* ------------------------------------------------------------------ */
/* PROJECTS                                                            */
/* ------------------------------------------------------------------ */
export const projectsIntro = {
  line: 'Web and AI projects built while learning. CREWSPACE and this portfolio are live, and more case studies are on the way.',
  counter: '2 LIVE PROJECTS · 1 COMING SOON',
}
const soon: CaseStudy = {
  problem: 'Coming soon. The full problem statement will be added here.',
  built: 'Coming soon. What I built and how it works will be added here.',
  role: 'Coming soon.',
  results: 'Coming soon.',
}
export const projects: Project[] = [
  {
    id: 'p1',
    name: 'CREWSPACE',
    subtitle: 'One space. Infinite possibilities.',
    badge: 'LIVE',
    description:
      'An all-in-one workspace web app for students and teams: tasks and approvals, projects, calendar, meetings and team chat, a study library for notes and previous year questions, an AI assistant, focus tracking and goals, with role-based Admin and CR panels and OTP-verified logins.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Render'],
    github: 'https://github.com/kishansingh0711/Crewspace',
    live: 'https://getcrewspace.onrender.com',
    preview: '/images/crewspace.png', // put crewspace.png inside public/images
    comingSoon: false,
    caseStudy: {
      problem:
        'Students and teams keep tasks, notes, previous year questions and meetings scattered across different apps and chats, so finding the right thing at the right time is hard.',
      built:
        'A full-stack web app that brings tasks, projects, calendar, meetings, team chat, files and notes into one dashboard, plus a study library with course, branch and semester filters where uploads are verified by a class representative (CR). It has separate Admin and CR panels and emailed OTP verification on every login. Built with Next.js, Prisma and PostgreSQL and deployed on Render.',
      role: 'Planned the features and user roles, built the full stack, designed the interface and deployed it.',
      results:
        'Live at getcrewspace.onrender.com. Next steps: more student-focused features and a security review before wider use.',
    },
  },
  {
    id: 'p2',
    name: 'Developer Portfolio',
    subtitle: 'Interactive portfolio + auto-updating CV',
    badge: 'LIVE',
    description:
      'This very website. A responsive developer portfolio with a 3D dotted portrait, a live LeetCode activity heatmap, a keyword chatbot and an ATS-friendly CV that updates itself whenever the content changes.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'Vercel'],
    github: 'https://github.com/kishansingh0711/jay-kishan-portfolio', // set to 'private' if the repo is private
    preview: '/og.jpg',
    comingSoon: false,
    caseStudy: {
      problem:
        'I needed one place to show my skills, my coding activity and my CV, and I wanted the CV to never go out of date when I add something new.',
      built:
        'A single-page React + TypeScript site where all text lives in one data file. The website, the chatbot and the ATS-friendly PDF CV all read from it, so one edit updates everything. A Vercel serverless function fetches LeetCode data for the live heatmap, and the hero portrait is a Three.js halftone dot effect with a lightweight fallback.',
      role: 'Designed, built, tested across phone, tablet and desktop sizes, and deployed it myself on Vercel.',
      results:
        'Live at jaykishan27.vercel.app. No horizontal overflow on any tested screen width, and the CV regenerates automatically after every update. What I would do differently: add automated tests for the CV generator and chatbot from day one instead of checking layouts by hand.',
    },
  },
  {
    id: 'p3',
    name: 'AI / ML Project',
    subtitle: 'Next case study',
    badge: 'COMING SOON',
    description:
      'A beginner-friendly AI / ML project built with Python. The idea, dataset and results will be documented here once it ships.',
    tech: ['Python', 'Machine Learning', 'NumPy', 'Pandas'],
    github: null,
    preview: null,
    comingSoon: true,
    caseStudy: soon,
  },
]

/* ------------------------------------------------------------------ */
/* EDUCATION / EXPERIENCE / SKILLS / PROCESS                           */
/* ------------------------------------------------------------------ */
export const education: Education[] = [
  {
    degree: 'B.Tech · CSE (AI/ML)',
    years: '2026 – 2030',
    school: 'GLA University',
    place: 'Mathura, Uttar Pradesh',
    score: 'byteXL Score 576 · Rank 618',
  },
  {
    degree: 'Class XII',
    years: '2024 – 2026',
    school: 'Saraswati Vidya Mandir Inter College',
    place: 'Banda, Uttar Pradesh',
    score: '74.8%',
  },
  {
    degree: 'Class X',
    years: '2022 – 2024',
    school: 'PHSRD Inter College',
    place: 'Banda, Uttar Pradesh',
    score: '80.33%',
  },
]

export const experience: Experience[] = [
  {
    role: 'Technical Team Member',
    org: 'Code Vortex',
    place: 'Mathura, Uttar Pradesh',
    period: 'Nov 2026 – Present',
    bullets: [
      'Built and developed web and mobile application features using modern technologies.',
      'Improved application functionality, performance and user experience.',
      'Integrated APIs and database systems to support application features.',
    ],
  },
]

export const certifications = [
  'Code Vortex LinkedIn Workshop: Participation Certificate',
  'byteXL Verified Skill: Python',
  'byteXL Verified Skill: Web Development',
]

export const skillGroups: SkillGroup[] = [
  {
    name: 'Programming',
    desc: "The languages I write regularly and the ones I'm sharpening.",
    tools: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    name: 'AI / ML',
    desc: "Currently learning the fundamentals and building towards real ML projects.",
    tools: ['Python', 'Machine Learning', 'NumPy', 'Pandas'],
  },
  {
    name: 'Data',
    desc: 'Storing, querying and shaping the data behind an app.',
    tools: ['PostgreSQL', 'SQL'],
  },
  {
    name: 'Web / Backend',
    desc: 'Interfaces people enjoy, and APIs that quietly do the work.',
    tools: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Node.js', 'REST API'],
  },
  {
    name: 'Tools',
    desc: 'My daily workflow from first commit to live link.',
    tools: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
  {
    name: 'CS Core',
    desc: 'The fundamentals that make everything else easier.',
    tools: ['Data Structures & Algorithms', 'Problem Solving', 'LeetCode'],
  },
]

export const processSteps = [
  { name: 'UNDERSTAND', desc: 'Find the real problem and who has it.' },
  { name: 'DESIGN', desc: 'Sketch a simple flow before any code.' },
  { name: 'BUILD', desc: 'Ship small, working pieces fast.' },
  { name: 'TEST', desc: 'Break it on purpose, then fix it.' },
  { name: 'SHIP', desc: 'Deploy, share, collect feedback.' },
]

export const quote = "Good software isn't just clean code. It's useful to the people it's built for."

/* ------------------------------------------------------------------ */
/* JOURNEY (built from education + experience above, so always in sync) */
/* ------------------------------------------------------------------ */
export const journey: JourneyItem[] = [
  ...experience.map<JourneyItem>((e) => ({
    category: 'EXPERIENCE',
    years: e.period,
    title: e.role,
    place: `${e.org} · ${e.place}`,
    detail: e.bullets[0],
  })),
  ...education.map<JourneyItem>((e) => ({
    category: 'EDUCATION',
    years: e.years,
    title: e.degree,
    place: `${e.school} · ${e.place}`,
    detail: e.score,
  })),
]

/* ------------------------------------------------------------------ */
/* ATS CV                                                              */
/* ------------------------------------------------------------------ */
export const cv = {
  fileName: 'Jay_Kishan_CV.pdf',
  headline: 'B.Tech CSE (AI/ML) Student | Aspiring Software Developer',
  summary:
    'B.Tech CSE (AI/ML) student at GLA University, Mathura, building strong computer science fundamentals and real web projects with JavaScript, TypeScript, React and Node.js. Technical team member at Code Vortex and active LeetCode problem solver. Looking forward to hackathons and collaborating on projects that solve real-world problems.',
  interests: 'AI, Machine Learning, Software Development, Problem Solving',
}

/* ------------------------------------------------------------------ */
/* CONTACT / FOOTER                                                    */
/* ------------------------------------------------------------------ */
export const contact = {
  pill: 'OPEN TO: HACKATHON TEAMS · AI/ML PROJECTS · COLLABORATIONS',
}