import { marquee } from '../data/content'

export default function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden>
      {marquee.map((item, i) => (
        <li key={i} className="flex items-center whitespace-nowrap font-display text-2xl uppercase tracking-wide text-cream sm:text-3xl">
          <span className="px-6 sm:px-8">{item}</span>
          <span className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  )
  return (
    <section
      aria-label="Highlights"
      className="group relative overflow-hidden border-y border-cream/10 bg-ink py-4"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
      <p className="sr-only">{marquee.join(', ')}</p>
    </section>
  )
}
