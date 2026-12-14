interface Props {
  left: string
  right: string
  tone?: 'dark' | 'light'
}

export default function SectionLabel({ left, right, tone = 'dark' }: Props) {
  const line = tone === 'light' ? 'border-ink/15' : 'border-cream/10'
  const text = tone === 'light' ? 'text-ink/70' : 'text-muted'
  return (
    <div
      className={`flex items-center justify-between gap-4 border-b pb-4 font-mono text-[10px] uppercase tracking-[0.22em] sm:text-xs ${line} ${text}`}
    >
      <span className="flex items-center gap-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
        {left}
      </span>
      <span className="text-right">{right}</span>
    </div>
  )
}
