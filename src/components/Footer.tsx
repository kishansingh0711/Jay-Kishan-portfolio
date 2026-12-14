import { profile } from '../data/content'
import { scrollToId } from '../lib/scroll'
import { IconArrowUp } from './ui/Icons'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 pt-10">
      <div className="container-x flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <p>© 2026 {profile.name} · Built with React + Three.js</p>
        <button
          type="button"
          onClick={() => scrollToId('top')}
          className="inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          Back to top <IconArrowUp />
        </button>
      </div>
      <p
        aria-hidden
        className="mt-6 h-[0.62em] select-none overflow-hidden whitespace-nowrap text-center font-display text-[clamp(5rem,19vw,20rem)] uppercase leading-[0.9] text-cream/10"
      >
        {profile.name}
      </p>
    </footer>
  )
}
