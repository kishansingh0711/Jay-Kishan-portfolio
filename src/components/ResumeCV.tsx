import { useState } from 'react'
import { cv } from '../data/content'
import { buildCvModel } from '../lib/cvModel'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconCheck, IconDownload } from './ui/Icons'

export default function ResumeCV() {
  const m = buildCvModel() // rebuilt from content.ts on every render, so it is always in sync
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  const download = async () => {
    setBusy(true)
    try {
      const { downloadCv } = await import('../lib/cv') // jsPDF loads only when needed
      downloadCv()
      setDone(true)
      window.setTimeout(() => setDone(false), 2500)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section id="resume" className="container-x py-24 lg:py-32">
      <SectionLabel left="09 / RESUME" right="ATS-FRIENDLY CV" />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 className="font-display text-[clamp(3.5rem,9vw,8rem)] uppercase leading-[0.92]">
              One click.
              <br />
              <span className="text-accent">Always fresh.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-muted">
              Download my CV as a clean, single-column PDF that Applicant Tracking Systems can read. It is generated from
              the same data as this portfolio, so whenever I update the site, the CV updates with it.
            </p>
            <ul className="mt-6 space-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/80">
              {['Plain text, real selectable words', 'Standard headings recruiters expect', 'No tables, icons or images'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <IconCheck className="text-accent" /> {t}
                </li>
              ))}
            </ul>
            <button type="button" onClick={download} disabled={busy} className="btn-primary mt-8">
              {done ? (
                <>
                  Downloaded <IconCheck />
                </>
              ) : (
                <>
                  {busy ? 'Preparing…' : 'Download CV (PDF)'} <IconDownload />
                </>
              )}
            </button>
          </Reveal>
        </div>

        {/* live preview */}
        <Reveal delay={0.15}>
          <div
            className="relative rounded-[1.5rem] bg-paper p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:p-9"
            aria-label="CV preview"
          >
            <span className="mb-4 inline-block rounded-full bg-ink px-3 py-1 sm:absolute sm:right-4 sm:top-4 sm:mb-0 font-mono text-[9px] uppercase tracking-[0.2em] text-cream">
              Live preview · {cv.fileName}
            </span>
            <p className="font-sans text-2xl font-semibold tracking-tight">{m.name}</p>
            <p className="text-xs text-ink/70">{m.headline}</p>
            <p className="text-xs text-ink/70">{m.contact.join('  |  ')}</p>

            <Block title="Summary">
              <p>{m.summary}</p>
            </Block>
            <Block title="Education">
              {m.education.map((e) => (
                <p key={e.title}>
                  <b>{e.title}</b> <span className="text-ink/60">({e.period})</span>
                  <br />
                  <i className="text-ink/60">{e.detail}</i>
                </p>
              ))}
            </Block>
            <Block title="Skills">
              {m.skills.map((s) => (
                <p key={s.label}>
                  <b>{s.label}:</b> {s.items}
                </p>
              ))}
            </Block>
            <Block title="Experience">
              {m.experience.map((e) => (
                <div key={e.title}>
                  <p>
                    <b>{e.title}</b> <span className="text-ink/60">({e.period})</span>
                  </p>
                  <ul className="ml-4 list-disc">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </Block>
            <Block title="Certifications and Courses">
              <ul className="ml-4 list-disc">
                {m.certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Block>
            <Block title="Links">
              {m.links.map((l) => (
                <p key={l.label} className="break-all">
                  <b>{l.label}:</b> {l.url}
                </p>
              ))}
            </Block>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <h3 className="border-b border-ink/25 pb-1 font-sans text-[11px] font-bold uppercase tracking-widest">{title}</h3>
      <div className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-ink/90">{children}</div>
    </div>
  )
}
