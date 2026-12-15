import { useRef, useState, type FormEvent } from 'react'
import { contact, profile } from '../data/content'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import { IconCheck, IconCopy, IconGitHub, IconInstagram, IconLeetCode, IconLinkedIn, IconSend } from './ui/Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({})
  const timer = useRef<number>()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // older browsers: fall back to a hidden textarea
      const ta = document.createElement('textarea')
      ta.value = profile.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const name = String(fd.get('name') ?? '').trim()
    const message = String(fd.get('message') ?? '').trim()
    const next: typeof errors = {}
    if (!name) next.name = 'Please tell me your name'
    if (!message) next.message = 'Please write a message'
    setErrors(next)
    if (next.name || next.message) return
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(message)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const socials = [
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: <IconLinkedIn /> },
    { label: 'GitHub', href: profile.socials.github, icon: <IconGitHub /> },
    { label: 'LeetCode', href: profile.socials.leetcode, icon: <IconLeetCode /> },
    { label: 'Instagram', href: profile.socials.instagram, icon: <IconInstagram /> },
  ]

  return (
    <section id="contact" className="container-x py-24 lg:py-32">
      <SectionLabel left="10 / CONTACT" right="LET'S MAKE IT HAPPEN" />

      <Reveal className="mt-10">
        <span className="inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/90 sm:text-[11px]">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28c840] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#28c840]" />
          </span>
          {contact.pill}
        </span>
        <h2 className="mt-6 font-display text-[clamp(3.5rem,11vw,10rem)] uppercase leading-[0.9]">Let's build</h2>
        <p className="font-serif text-[clamp(2.5rem,7vw,6rem)] italic leading-none text-accent">something.</p>
      </Reveal>

      <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Contact details</h3>
          <dl className="mt-8 space-y-8">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Email</dt>
              <dd className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="link-hover break-all text-xl sm:text-2xl">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      Copied <IconCheck />
                    </>
                  ) : (
                    <>
                      Copy <IconCopy />
                    </>
                  )}
                </button>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Location</dt>
              <dd className="mt-2 text-xl sm:text-2xl">{profile.city}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Connect</dt>
              <dd className="mt-3 flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-lg transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent"
                  >
                    {s.icon}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="space-y-8">
            <div>
              <label htmlFor="c-name" className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Your name
              </label>
              <input
                id="c-name"
                name="name"
                type="text"
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'c-name-err' : undefined}
                className="mt-2 w-full border-0 border-b border-cream/25 bg-transparent py-3 text-lg text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-accent"
                placeholder="Your Name..."
              />
              {errors.name && (
                <p id="c-name-err" className="mt-2 text-sm text-accent">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="c-msg" className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Message
              </label>
              <textarea
                id="c-msg"
                name="message"
                rows={4}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'c-msg-err' : undefined}
                className="mt-2 w-full resize-none border-0 border-b border-cream/25 bg-transparent py-3 text-lg text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-accent"
                placeholder="Tell me about your idea, team or opportunity…"
              />
              {errors.message && (
                <p id="c-msg-err" className="mt-2 text-sm text-accent">
                  {errors.message}
                </p>
              )}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              Opens your email app with the message ready to send.
            </p>
            <button type="submit" className="btn-primary">
              Send message <IconSend />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
