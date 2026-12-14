import { lazy, Suspense } from 'react'
import { motion } from 'motion/react'
import { heroStats, profile } from '../data/content'
import { useClock } from '../hooks/useClock'
import { scrollToId } from '../lib/scroll'
import PortraitFallback from './PortraitFallback'
import { IconArrowDown, IconArrowUpRight, IconGitHub, IconInstagram, IconLeetCode, IconLinkedIn, IconMail } from './ui/Icons'

const Portrait = lazy(() => import('./Portrait'))

export default function Hero() {
  const time = useClock(profile.timezone)
  const letters = profile.heroWord.split('')

  const socials = [
    { label: 'LinkedIn', href: profile.socials.linkedin, icon: <IconLinkedIn /> },
    { label: 'GitHub', href: profile.socials.github, icon: <IconGitHub /> },
    { label: 'LeetCode', href: profile.socials.leetcode, icon: <IconLeetCode /> },
    { label: 'Instagram', href: profile.socials.instagram, icon: <IconInstagram /> },
    { label: 'Email', href: `mailto:${profile.email}`, icon: <IconMail /> },
  ]

  return (
    <section id="top" className="relative flex min-h-screen flex-col overflow-hidden pb-24 pt-28 lg:min-h-[max(100svh,760px)] lg:pb-0 lg:pt-0">
      {/* soft red glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,107,255,0.2),transparent_62%)]"
      />

      {/* giant background word */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center lg:items-center"
      >
        <h2 className="flex font-display text-[20vw] uppercase lg:text-[17vw] leading-[0.9] lg:mt-6">
          {letters.map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden py-[0.04em]">
              <motion.span
                className="inline-block bg-gradient-to-b from-cream/60 to-transparent bg-clip-text text-transparent"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      <div className="container-x relative z-20 flex flex-1 flex-col lg:pb-20 lg:pt-40">
        {/* corner labels */}
        <div className="flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted min-[400px]:text-[10px] sm:text-[11px] sm:tracking-[0.22em] lg:absolute lg:inset-x-10 lg:top-28">
          <div className="space-y-1">
            {profile.cornerLeft.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <div className="space-y-1 text-right">
            <p>
              PORTFOLIO 2026 <span className="text-accent">✦</span>
            </p>
            <p>
              {profile.cityLabel} · {time} {profile.tzLabel}
            </p>
          </div>
        </div>

        {/* main grid */}
        <div className="mt-8 flex flex-1 flex-col lg:mt-0 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
          {/* left: greeting + name */}
          <div className="relative z-20 lg:-mr-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-script text-5xl text-cream/90 sm:text-6xl"
            >
              Hello, I'm
            </motion.p>
            <h1 className="mt-1 font-display text-[clamp(4rem,9vw,8.5rem)] uppercase leading-[0.92] text-cream">
              <span className="block">{profile.firstName}</span>
              <span className="block">{profile.lastName}</span>
            </h1>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent sm:text-xs">
              {profile.role}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted sm:text-base">{profile.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" className="btn-primary" onClick={() => scrollToId('projects')}>
                View projects <IconArrowUpRight />
              </button>
              <button type="button" className="btn-ghost" onClick={() => scrollToId('contact')}>
                Hire me
              </button>
            </div>
          </div>

          {/* center: portrait */}
          <div
            id="portrait-slot"
            className="relative z-10 mx-auto my-8 aspect-[25/27] w-[min(86vw,480px)] lg:-mb-20 lg:my-0 lg:w-[min(80vh,44vw,720px)] lg:self-end"
          >
            <Suspense fallback={<PortraitFallback />}>
              <Portrait />
            </Suspense>
          </div>

          {/* right: line + stats */}
          <div className="relative z-20 lg:justify-self-end">
            <div className="flex items-start gap-4 lg:max-w-[240px]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/30 text-lg text-accent">
                <IconArrowUpRight />
              </span>
              <p className="text-sm leading-relaxed text-cream/90">{profile.heroLine}</p>
            </div>
            <ul className="mt-6 divide-y divide-cream/10 border-y border-cream/10 lg:max-w-[260px]">
              {heroStats.map((s) => (
                <li key={s.label} className="flex items-center gap-4 py-3">
                  <span className="font-display text-5xl leading-none text-accent">{s.value}</span>
                  <span className="max-w-[9rem] font-mono text-[10px] uppercase leading-snug tracking-[0.18em] text-muted">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom row */}
        <div className="relative mt-10 flex items-center justify-between lg:absolute lg:inset-x-10 lg:bottom-8 lg:mt-0">
          <span className="hidden w-32 lg:block" aria-hidden />
          <button
            type="button"
            onClick={() => scrollToId('about')}
            className="mx-auto flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted transition-colors hover:text-accent lg:absolute lg:left-1/2 lg:-translate-x-1/2"
            aria-label="Scroll to About"
          >
            Scroll
            <IconArrowDown className="animate-bounceY text-base text-accent" />
          </button>
          <ul className="absolute right-0 top-1/2 flex -translate-y-1/2 gap-2 max-lg:static max-lg:translate-y-0 lg:static">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.label === 'Email' ? undefined : '_blank'}
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-base text-cream transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
