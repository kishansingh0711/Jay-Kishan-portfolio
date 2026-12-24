import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { skillGroups } from '../data/content'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconChevron } from './ui/Icons'

function Ribbon({ items, reverse, className }: { items: string[]; reverse?: boolean; className: string }) {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden>
      {items.map((s, i) => (
        <li key={i} className="flex items-center whitespace-nowrap font-display text-3xl uppercase sm:text-4xl">
          <span className="px-5">{s}</span>
          <span>✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className={`absolute inset-x-[-5%] w-[110%] overflow-hidden py-4 ${className}`} aria-hidden>
      <div className={`flex w-max ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {row}
        {row}
      </div>
    </div>
  )
}

export default function Skills() {
  const [open, setOpen] = useState(1) // AI / ML is open by default
  const all = Array.from(new Set(skillGroups.flatMap((g) => g.tools).map((t) => t.toUpperCase())))

  return (
    <section id="skills" className="overflow-x-hidden py-24 lg:py-32">
      <div className="container-x">
        <SectionLabel left="06 / SKILLS" right="LANGUAGES · ML · DATA · WEB · CLOUD · TOOLS" />
        <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.92]">
              What I
              <br />
              <span className="bg-gradient-to-r from-accent to-[#0c1f66] bg-clip-text text-transparent">can do.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="text-muted">Seven areas, one toolkit. Open a row to see the tools inside.</p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-cream/10">
          {skillGroups.map((g, i) => {
            const isOpen = open === i
            return (
              <li key={g.name} className="border-b border-cream/10">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`skill-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-8"
                  >
                    <span className="font-mono text-xs tracking-[0.2em] text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={`flex-1 font-display text-4xl uppercase leading-none transition-colors duration-300 sm:text-6xl ${
                        isOpen ? 'text-accent' : 'text-cream group-hover:text-accent'
                      }`}
                    >
                      {g.name}
                    </span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-full border text-xl transition duration-300 ${
                        isOpen ? 'rotate-180 border-accent text-accent' : 'border-cream/25'
                      }`}
                    >
                      <IconChevron />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`skill-panel-${i}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 sm:grid-cols-2 sm:pl-14">
                        <p className="max-w-md text-muted">{g.desc}</p>
                        <ul className="flex flex-wrap content-start gap-2">
                          {g.tools.map((t) => (
                            <li key={t} className="rounded-full border border-cream/20 px-4 py-1.5 text-sm">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>

      {/* crossing ribbons */}
      <div className="relative mt-24 h-52 overflow-hidden sm:h-60" aria-hidden>
        <Ribbon items={all} className="top-12 -rotate-3 bg-accent text-cream" />
        <Ribbon
          items={all}
          reverse
          className="top-20 rotate-2 bg-ink-2 text-transparent [-webkit-text-stroke:1px_#F2ECE1]"
        />
      </div>
    </section>
  )
}