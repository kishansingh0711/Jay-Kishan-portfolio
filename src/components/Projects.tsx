import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { projects, projectsIntro, type Project } from '../data/content'
import { useIsDesktop } from '../hooks/useMediaQuery'
import CaseStudy from './CaseStudy'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconGitHub } from './ui/Icons'

function IconGlobe() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
    </svg>
  )
}

function BrowserWindow({ p }: { p: Project }) {
  const isVideo = !!p.preview && /\.(mp4|webm)$/i.test(p.preview)
  const code = p.github && p.github !== 'private' ? p.github : null
  const hasActions = !!p.live || !!code
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-cream/10 bg-ink shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-widest text-muted">
          {p.name.toLowerCase().replace(/\s+/g, '-')} · {p.comingSoon ? 'soon' : 'live'}
        </span>
      </div>
      {p.preview ? (
        isVideo ? (
          <video src={p.preview} autoPlay muted loop playsInline className="aspect-video w-full object-cover" />
        ) : (
          <img src={p.preview} alt={`${p.name} screenshot`} loading="lazy" className="aspect-video w-full object-cover" />
        )
      ) : (
        <div className="grid aspect-video place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(47,107,255,0.28),transparent_60%)]">
          <div className="w-3/4 space-y-3" aria-hidden>
            <div className="h-3 w-2/3 animate-pulse rounded-full bg-cream/15" />
            <div className="h-3 w-full animate-pulse rounded-full bg-cream/10" />
            <div className="h-3 w-5/6 animate-pulse rounded-full bg-cream/10" />
            <div className="mt-6 h-16 animate-pulse rounded-xl bg-cream/5" />
          </div>
          <p className="absolute font-serif text-3xl italic text-cream/90">{p.comingSoon ? 'Coming soon' : p.name}</p>
        </div>
      )}
      {hasActions && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[41px] flex flex-wrap items-center justify-center gap-3 bg-ink/70 p-4 opacity-0 backdrop-blur-sm transition-opacity duration-300 focus-within:pointer-events-auto focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:items-end [@media(hover:none)]:bg-gradient-to-t [@media(hover:none)]:from-ink/90 [@media(hover:none)]:to-transparent [@media(hover:none)]:opacity-100 [@media(hover:none)]:backdrop-blur-none"
        >
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(47,107,255,0.55)] transition hover:scale-105 sm:px-6 sm:text-base"
            >
              <IconGlobe /> Website
            </a>
          )}
          {code && (
            <a
              href={code}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border-2 border-accent bg-ink px-5 py-3 text-sm font-semibold text-cream shadow-[0_0_30px_rgba(47,107,255,0.35)] transition hover:scale-105 sm:px-6 sm:text-base"
            >
              <IconGitHub /> GitHub Code
            </a>
          )}
        </div>
      )}
    </div>
  )
}

function Card({
  p,
  i,
  n,
  progress,
  desktop,
  onOpen,
}: {
  p: Project
  i: number
  n: number
  progress: MotionValue<number>
  desktop: boolean
  onOpen: (el: HTMLElement) => void
}) {
  const target = 1 - (n - 1 - i) * 0.05
  const range: [number, number] = [i / n, 1]
  const scale = useTransform(progress, range, [1, target])
  const filter = useTransform(progress, range, ['brightness(1)', 'brightness(0.55)'])

  return (
    <div
      className={desktop ? 'sticky mb-10 pb-6' : 'mb-8'}
      style={desktop ? { top: 96 + i * 24 } : undefined}
    >
      <motion.article
        style={desktop ? { scale, filter, transformOrigin: 'top center' } : undefined}
        className="grid gap-8 rounded-[2rem] border border-cream/10 bg-ink-2 p-6 sm:p-10 lg:grid-cols-2 lg:gap-12"
      >
        <div className="order-2 flex flex-col lg:order-1">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
              {p.badge}
            </span>
            <span className="font-mono text-xs tracking-[0.2em] text-muted">
              {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
          </div>
          <h3 className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] uppercase leading-[0.95]">{p.name}</h3>
          <p className="mt-2 font-serif text-2xl italic text-accent">{p.subtitle}</p>
          <p className="mt-5 max-w-lg leading-relaxed text-muted">{p.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t} className="rounded-full border border-cream/20 px-3 py-1 text-xs text-cream/90">
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
            <button type="button" className="btn-primary" onClick={(e) => onOpen(e.currentTarget)} aria-haspopup="dialog">
              Case study
            </button>
          </div>
        </div>
        <div className="relative order-1 self-center lg:order-2">
          <BrowserWindow p={p} />
        </div>
      </motion.article>
    </div>
  )
}

export default function Projects() {
  const listRef = useRef<HTMLDivElement>(null)
  const desktop = useIsDesktop()
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })

  const close = useCallback(() => {
    setOpenIdx(null)
    window.setTimeout(() => openerRef.current?.focus(), 0)
  }, [])
  const next = useCallback(() => setOpenIdx((i) => (i === null ? i : (i + 1) % projects.length)), [])

  return (
    <section id="projects" className="container-x py-24 lg:py-32">
      <SectionLabel left="04 / SELECTED WORK" right="SCROLL THROUGH · OPEN A CASE STUDY" />
      <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.92]">
            Selected
            <br />
            work.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="max-w-md">
          <p className="text-muted">{projectsIntro.line}</p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{projectsIntro.counter}</p>
        </Reveal>
      </div>

      <div ref={listRef} className="mt-14">
        {projects.map((p, i) => (
          <Card
            key={p.id}
            p={p}
            i={i}
            n={projects.length}
            progress={scrollYProgress}
            desktop={desktop}
            onOpen={(el) => {
              openerRef.current = el
              setOpenIdx(i)
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <CaseStudy
            key={openIdx}
            project={projects[openIdx]}
            index={openIdx}
            total={projects.length}
            onClose={close}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  )
}