import { useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { story } from '../data/content'

const POS = [
  'left-[4%] top-[14%] -rotate-6',
  'right-[5%] top-[10%] rotate-3',
  'left-[8%] bottom-[20%] rotate-2 max-md:hidden',
  'right-[8%] bottom-[18%] -rotate-3 max-md:hidden',
]
const SPEED: [number, number][] = [
  [40, -60],
  [70, -30],
  [20, -90],
  [60, -50],
]

function FloatCard({
  i,
  card,
  progress,
}: {
  i: number
  card: { title: string; lines: string[] }
  progress: MotionValue<number>
}) {
  const y = useTransform(progress, [0, 1], SPEED[i])
  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      className={`absolute z-10 w-[9.5rem] sm:w-52 ${POS[i]}`}
    >
      <div className="animate-float rounded-2xl border border-cream/10 bg-ink-2 shadow-[0_20px_50px_rgba(0,0,0,0.6)]" style={{ animationDelay: `${i * 0.7}s` }}>
        <div className="flex items-center gap-1.5 border-b border-cream/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 truncate font-mono text-[9px] uppercase tracking-widest text-muted">{card.title}</span>
        </div>
        <div className="space-y-1 px-3 py-3 font-mono text-[10px] leading-relaxed text-cream/90 sm:text-[11px]">
          {card.lines.map((l) => (
            <p key={l} className="truncate">
              <span className="text-accent">›</span> {l}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const [step, setStep] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const s = v < 0.333 ? 0 : v < 0.666 ? 1 : 2
    setStep((prev) => (prev === s ? prev : s))
  })

  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])
  const s = story[step]

  return (
    <section id="story" ref={ref} className="relative h-[300vh]" aria-label="Think, build, ship">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* rotating circle outline */}
        <div
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-cream/10"
        />

        {/* floating cards */}
        <AnimatePresence>
          {s.cards.map((c, i) => (
            <FloatCard key={`${step}-${i}`} i={i} card={c} progress={scrollYProgress} />
          ))}
        </AnimatePresence>

        {/* the word */}
        <div className="relative z-20 px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted sm:text-xs">{s.label}</p>
              <h2 className="bg-gradient-to-b from-accent to-[#0c1f66] bg-clip-text font-display text-[clamp(5rem,18vw,18rem)] uppercase leading-[0.95] text-transparent">
                {s.word}.
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-cream/80 sm:max-w-lg sm:text-base">
                {s.line}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* progress rail */}
        <div className="absolute inset-x-0 bottom-8 z-20 px-6">
          <div className="mx-auto max-w-md">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.22em] sm:text-xs">
              {story.map((st, i) => (
                <span key={st.word} className={i === step ? 'text-cream' : 'text-muted/60'}>
                  {String(i + 1).padStart(2, '0')} {st.word}
                </span>
              ))}
            </div>
            <div className="mt-3 h-px w-full bg-cream/10">
              <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
