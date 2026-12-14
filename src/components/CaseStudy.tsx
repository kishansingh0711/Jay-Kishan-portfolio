import { motion } from 'motion/react'
import type { Project } from '../data/content'
import { useModal } from '../hooks/useModal'
import { IconArrowRight, IconArrowUpRight, IconClose, IconGitHub } from './ui/Icons'

interface Props {
  project: Project
  index: number
  total: number
  onClose: () => void
  onNext: () => void
}

export default function CaseStudy({ project: p, index, total, onClose, onNext }: Props) {
  const ref = useModal(true, onClose)
  const isVideo = !!p.preview && /\.(mp4|webm)$/i.test(p.preview)
  const sections: [string, string][] = [
    ['The problem', p.caseStudy.problem],
    ['What I built', p.caseStudy.built],
    ['My role', p.caseStudy.role],
    ['Results', p.caseStudy.results],
  ]

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/80 backdrop-blur-xl sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={`${p.name} case study`}
        tabIndex={-1}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-[2rem] border border-cream/10 bg-ink-2 p-5 shadow-2xl sm:rounded-[2rem] sm:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {String(index + 1).padStart(2, '0')} / {p.name}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2.5rem,7vw,5rem)] uppercase leading-none">{p.name}</h3>
            <p className="mt-2 font-serif text-2xl italic text-accent">{p.subtitle}</p>
            <span className="mt-4 inline-block rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]">
              {p.badge}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/20 text-xl hover:border-accent hover:text-accent"
          >
            <IconClose />
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-cream/10 bg-ink">
          {p.preview ? (
            isVideo ? (
              <video src={p.preview} controls playsInline className="w-full" />
            ) : (
              <img src={p.preview} alt={`${p.name} screenshot`} className="w-full" loading="lazy" />
            )
          ) : (
            <div className="grid aspect-video place-items-center bg-[radial-gradient(circle_at_30%_30%,rgba(47,107,255,0.25),transparent_60%)] text-center">
              <p className="font-serif text-3xl italic text-cream/90 sm:text-4xl">Demo coming soon</p>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {sections.map(([title, body]) => (
            <div key={title}>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">{title}</h4>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </div>
          ))}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">Tech stack</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-cream/20 px-3 py-1 text-xs">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {p.github && p.github !== 'private' ? (
            <a className="btn-ghost" href={p.github} target="_blank" rel="noreferrer noopener">
              <IconGitHub /> GitHub
            </a>
          ) : (
            <button type="button" className="btn-ghost" disabled>
              {p.github === 'private' ? 'Code private' : 'Code coming soon'}
            </button>
          )}
          {p.live && (
            <a className="btn-primary" href={p.live} target="_blank" rel="noreferrer noopener">
              Live demo <IconArrowUpRight />
            </a>
          )}
          {total > 1 && (
            <button type="button" className="btn-primary ml-auto" onClick={onNext}>
              Next project <IconArrowRight />
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
