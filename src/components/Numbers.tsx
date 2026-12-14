import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'
import { numbers, type NumberStat } from '../data/content'
import { useLeetCode } from '../hooks/useLeetCode'
import SectionLabel from './ui/SectionLabel'

function Counter({ stat, live }: { stat: NumberStat; live: number | null | undefined }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const reduce = useReducedMotion()
  const target = stat.live ? live : typeof stat.value === 'number' ? stat.value : null
  const [v, setV] = useState(0)

  useEffect(() => {
    if (!inView || target == null) return
    if (reduce) {
      setV(target)
      return
    }
    const controls = animate(0, target, { duration: 1.6, ease: 'easeOut', onUpdate: (n) => setV(n) })
    return () => controls.stop()
  }, [inView, target, reduce])

  let shown: string
  if (typeof stat.value === 'string') shown = stat.value
  else if (target == null) shown = stat.live && live === undefined ? '…' : '—'
  else shown = v.toFixed(stat.decimals ?? 0)

  return (
    <span ref={ref}>
      {stat.prefix}
      {shown}
      {stat.suffix}
    </span>
  )
}

export default function Numbers() {
  const { data, loading } = useLeetCode()
  const live = loading ? undefined : data ? data.totalSolved : null

  return (
    <section id="numbers" className="container-x py-24 lg:py-32">
      <SectionLabel left="02 / THE NUMBERS" right="REAL RESULTS" />
      <ul className="mt-12 grid grid-cols-2 lg:grid-cols-5">
        {numbers.map((s, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`border-cream/10 px-1 py-8 sm:px-6 lg:border-l ${i === 0 ? 'lg:border-l-0 lg:pl-0' : ''} ${
              i % 2 === 1 ? 'max-lg:border-l max-lg:pl-6' : ''
            } ${i === numbers.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}
          >
            <p className="font-mono text-xs tracking-[0.2em] text-accent">{String(i + 1).padStart(2, '0')}</p>
            <p className="mt-4 font-display text-[clamp(3rem,6vw,5.5rem)] uppercase leading-none">
              <Counter stat={s} live={live} />
            </p>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">{s.desc}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
