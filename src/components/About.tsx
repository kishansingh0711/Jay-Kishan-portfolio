import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { about, profile } from '../data/content'
import { scrollToId } from '../lib/scroll'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconGitHub } from './ui/Icons'

interface W {
  text: string
  hi: boolean
}

function parse(sentence: string): W[] {
  const out: W[] = []
  sentence.split('*').forEach((seg, i) => {
    seg
      .split(/\s+/)
      .filter(Boolean)
      .forEach((t) => out.push({ text: t, hi: i % 2 === 1 }))
  })
  return out
}

function Word({ w, i, n, progress }: { w: W; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n
  const end = Math.min(1, start + 1.6 / n)
  const opacity = useTransform(progress, [start, end], [0.2, 1])
  return (
    <motion.span
      style={{ opacity }}
      className={w.hi ? 'font-serif italic text-accent' : undefined}
    >
      {w.text}{' '}
    </motion.span>
  )
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })
  const words = parse(about.sentence)

  return (
    <section id="about" className="container-x py-24 lg:py-32">
      <SectionLabel left="01 / ABOUT ME" right="THE PERSON BEHIND THE WORK" />
      <Reveal>
        <h2 className="mt-10 font-display text-6xl uppercase leading-none sm:text-7xl">About me</h2>
      </Reveal>

      <p
        ref={ref}
        className="mt-10 max-w-6xl text-[clamp(1.75rem,3.6vw,3.5rem)] font-medium leading-[1.15] tracking-tight"
        aria-label={about.sentence.replace(/\*/g, '')}
      >
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} progress={scrollYProgress} />
        ))}
      </p>

      <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">{about.paragraph}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-cream/10 bg-cream/10">
            {about.info.map((it) => (
              <div key={it.label} className="bg-ink-2 p-5 sm:p-6">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{it.label}</dt>
                <dd className="mt-2 text-base text-cream sm:text-lg">{it.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={() => scrollToId('contact')}>
          Let's talk
        </button>
        <a className="btn-ghost" href={profile.socials.github} target="_blank" rel="noreferrer noopener">
          <IconGitHub /> GitHub
        </a>
      </Reveal>
    </section>
  )
}
