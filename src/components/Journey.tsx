import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { certifications, journey, type JourneyItem } from '../data/content'
import { useIsDesktop } from '../hooks/useMediaQuery'
import SectionLabel from './ui/SectionLabel'
import { IconCheck } from './ui/Icons'

function JourneyCard({ item, index }: { item: JourneyItem; index: number }) {
  return (
    <article className="relative flex h-[26rem] w-[85vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl bg-ink p-7 text-cream sm:w-[420px] lg:h-[28rem]">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
          {item.category}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{item.years}</span>
      </div>
      <div className="relative z-10">
        <h3 className="font-display text-4xl uppercase leading-[1.02]">{item.title}</h3>
        <p className="mt-3 text-accent">{item.place}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-6 right-2 font-display text-[9rem] leading-none text-cream/[0.06]"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </article>
  )
}

function CertCard() {
  return (
    <article className="flex h-[26rem] w-[85vw] shrink-0 snap-center flex-col rounded-3xl border border-ink/30 bg-paper p-7 text-ink sm:w-[420px] lg:h-[28rem]">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/70">CERTIFICATIONS</p>
      <ul className="mt-6 space-y-4">
        {certifications.map((c) => (
          <li key={c} className="flex gap-3 text-base leading-snug">
            <IconCheck className="mt-1 shrink-0 text-lg text-accent" />
            {c}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Journey() {
  const desktop = useIsDesktop()
  const outer = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)
  const [maxX, setMaxX] = useState(0)
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -maxX])

  useEffect(() => {
    const measure = () => {
      if (!row.current) return
      setMaxX(Math.max(0, row.current.scrollWidth - window.innerWidth + 64))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (row.current) ro.observe(row.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [desktop])

  const cards = (
    <>
      {journey.map((j, i) => (
        <JourneyCard key={`${j.title}-${i}`} item={j} index={i} />
      ))}
      <CertCard />
    </>
  )

  return (
    <section id="journey" className="container-x py-6">
      <div className="rounded-[2rem] bg-paper text-ink">
        {desktop ? (
          <div ref={outer} className="relative h-[300vh]">
            <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden rounded-[2rem]">
              <div className="px-10">
                <SectionLabel tone="light" left="08 / JOURNEY" right="EDUCATION · LEADERSHIP · CREATOR" />
                <h2 className="mt-6 font-display text-[clamp(3rem,6vw,5.5rem)] uppercase leading-[0.95]">
                  Education &amp; experience.
                </h2>
              </div>
              <motion.div ref={row} style={{ x }} className="mt-10 flex w-max gap-6 pl-10 pr-10">
                {cards}
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="py-12">
            <div className="px-5">
              <SectionLabel tone="light" left="08 / JOURNEY" right="EDUCATION · LEADERSHIP" />
              <h2 className="mt-6 font-display text-5xl uppercase leading-[0.95]">Education &amp; experience.</h2>
            </div>
            <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">{cards}</div>
          </div>
        )}
      </div>
    </section>
  )
}
