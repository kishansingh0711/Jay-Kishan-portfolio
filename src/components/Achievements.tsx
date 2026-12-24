import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { achievements, achievementsIntro, type Achievement } from '../data/content'
import { useModal } from '../hooks/useModal'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconArrowLeft, IconArrowRight, IconArrowUpRight, IconClose, IconPin } from './ui/Icons'

function Gallery({ item, onClose }: { item: Achievement; onClose: () => void }) {
  const [idx, setIdx] = useState(0)
  const ref = useModal(true, onClose)
  const n = item.photos.length
  const photo = item.photos[idx]

  const prev = useCallback(() => setIdx((i) => (i - 1 + n) % n), [n])
  const next = useCallback(() => setIdx((i) => (i + 1) % n), [n])

  useEffect(() => {
    if (n < 2) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [n, prev, next])

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        tabIndex={-1}
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full w-full max-w-4xl flex-col gap-5 overflow-y-auto rounded-[2rem] border border-cream/10 bg-ink-2 p-5 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
              {item.badge}
            </span>
            <h3 className="mt-3 font-display text-4xl uppercase leading-none sm:text-5xl">{item.title}</h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              {item.date} · {item.venue}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/20 text-xl hover:border-accent hover:text-accent"
          >
            <IconClose />
          </button>
        </div>

        {n > 0 ? (
          <>
            <div className="relative">
              <img
                src={photo.src}
                alt={photo.caption}
                className="mx-auto max-h-[55vh] w-full rounded-2xl object-contain"
              />
              {n > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-xl hover:bg-accent"
                  >
                    <IconArrowLeft />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-ink/80 text-xl hover:bg-accent"
                  >
                    <IconArrowRight />
                  </button>
                </>
              )}
            </div>
            <p className="text-center font-serif text-xl italic text-cream/90">{photo.caption}</p>
            {n > 1 && (
              <div className="flex justify-center gap-2">
                {item.photos.map((p, i) => (
                  <button
                    key={p.src}
                    type="button"
                    onClick={() => setIdx(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === idx}
                    className={`h-14 w-14 overflow-hidden rounded-lg border-2 transition ${
                      i === idx ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="grid place-items-center rounded-2xl border border-dashed border-cream/15 px-6 py-16 text-center">
            <p className="font-serif text-3xl italic text-cream/90">Photos and certificates coming soon.</p>
            <p className="mt-3 max-w-md text-sm text-muted">{item.line}</p>
          </div>
        )}

        {item.credentialId && (
          <p className="break-all font-mono text-[11px] text-muted">Credential ID: {item.credentialId}</p>
        )}

        {item.link && (
          <a href={item.link} target="_blank" rel="noreferrer noopener" className="btn-ghost self-start">
            {item.credentialId ? 'Show credential' : 'View on web'} <IconArrowUpRight />
          </a>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Achievements() {
  const [open, setOpen] = useState<Achievement | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    window.setTimeout(() => openerRef.current?.focus(), 0)
  }, [])

  return (
    <section id="achievements" className="container-x py-24 lg:py-32">
      <SectionLabel left="03 / ACHIEVEMENTS" right="STARTING STRONG · 2026" />

      <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.92]">
            {achievementsIntro.heading[0]}
            <br />
            {achievementsIntro.heading[1]}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="max-w-md">
          <p className="text-muted">{achievementsIntro.line}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">OPEN A CARD FOR DETAILS</p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <Reveal key={a.id} delay={i * 0.1} className="h-full">
            <button
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget
                setOpen(a)
              }}
              aria-haspopup="dialog"
              className="group relative flex h-full min-h-[22rem] w-full flex-col justify-end overflow-hidden rounded-3xl border border-cream/10 bg-ink-2 p-6 text-left transition duration-500 hover:border-accent/60 sm:p-8 lg:min-h-[26rem]"
            >
              {a.photos[0] ? (
                <div className="mb-6 flex flex-1 items-center">
                  <img
                    src={a.photos[0].src}
                    alt={a.photos[0].caption}
                    loading="lazy"
                    className="h-auto w-full rounded-xl"
                  />
                </div>
              ) : (
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(47,107,255,0.35),transparent_55%)] transition duration-700 group-hover:scale-110"
                />
              )}
              <div className="relative">
                <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
                  {a.badge}
                </span>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{a.date}</p>
                <h3 className="mt-1 font-display text-4xl uppercase leading-none sm:text-5xl">{a.title}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-muted">
                  <IconPin className="text-accent" /> {a.venue}
                </p>
                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-cream">
                  VIEW DETAILS →
                </p>
              </div>
            </button>
          </Reveal>
        ))}
        <Reveal delay={0.2} className="lg:hidden">
          <div className="grid min-h-[10rem] place-items-center rounded-3xl border border-dashed border-cream/15 p-6 text-center font-serif text-2xl italic text-muted">
            Next win loading…
          </div>
        </Reveal>
      </div>

      <AnimatePresence>{open && <Gallery key={open.id} item={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}