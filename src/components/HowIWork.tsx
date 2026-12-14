import { motion } from 'motion/react'
import { education, processSteps, profile, quote, skillGroups } from '../data/content'
import { scrollToId } from '../lib/scroll'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconArrowUpRight } from './ui/Icons'

export default function HowIWork() {
  const allSkills = Array.from(new Set(skillGroups.flatMap((g) => g.tools)))

  return (
    <section id="how" className="container-x py-24 lg:py-32">
      <SectionLabel left="05 / HOW I WORK" right="EDUCATION · PROCESS · PHILOSOPHY" />

      {/* Part A */}
      <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Education</h3>
          <ol className="mt-8 space-y-9 border-l border-accent/60 pl-7">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 0.08}>
                <li className="relative">
                  <span aria-hidden className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
                  <p className="font-display text-3xl uppercase leading-tight text-cream sm:text-4xl">{e.degree}</p>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent">{e.years}</p>
                  <p className="mt-2 text-muted">
                    {e.school} · {e.score}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Skills</h3>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {allSkills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-cream/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/90 transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Part B */}
      <div className="mt-24">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Work process</h3>
        <div className="relative mt-10">
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute left-0 top-[1.1rem] hidden h-px w-full origin-left bg-accent/60 lg:block"
          />
          <ol className="grid gap-8 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.1}>
                <li className="relative">
                  <span className="relative z-10 inline-block bg-ink pr-3 font-display text-4xl leading-none text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-4 font-display text-2xl uppercase">{s.name}</p>
                  <p className="mt-1 text-sm text-muted">{s.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>

      {/* Part C */}
      <Reveal className="mt-28">
        <figure className="max-w-4xl">
          <span aria-hidden className="block font-serif text-8xl leading-none text-accent">
            “
          </span>
          <blockquote className="-mt-6 font-serif text-[clamp(1.9rem,4vw,3.5rem)] italic leading-[1.15]">
            {quote}
          </blockquote>
          <figcaption className="mt-6 font-script text-5xl text-cream/90">{profile.firstName}</figcaption>
        </figure>
      </Reveal>

      {/* Part D */}
      <Reveal className="mt-28">
        <div className="rounded-[2rem] border border-cream/10 bg-ink-2 px-6 py-14 text-center sm:py-20">
          <p className="font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.95]">
            Let's create
            <br />
            <span className="text-accent">something great together.</span>
          </p>
          <button type="button" className="btn-primary mt-10" onClick={() => scrollToId('contact')}>
            Start a conversation <IconArrowUpRight />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
