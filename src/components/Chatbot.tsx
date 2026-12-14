import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../data/content'
import { answer, type Answer } from '../lib/chatAnswers'
import { scrollToId } from '../lib/scroll'
import { IconClose, IconSend } from './ui/Icons'

interface Msg {
  from: 'bot' | 'me'
  text: string
  link?: Answer['link']
}

const BOT = `${profile.initials.replace('.', '')}.AI`
const CHIPS = ['Achievements', 'Projects', 'Skills', 'Education', 'How to contact']

export default function Chatbot() {
  const [show, setShow] = useState(false)
  const [open, setOpen] = useState(false)
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: `Hi! I'm ${BOT}, a small guide to ${profile.firstName}'s work. Ask me anything about this portfolio.` },
  ])
  const endRef = useRef<HTMLDivElement>(null)
  const openBtn = useRef<HTMLButtonElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const timer = useRef<number>()

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        openBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    inputRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, typing, open])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const ask = (q: string) => {
    const text = q.trim()
    if (!text || typing) return
    setMsgs((m) => [...m, { from: 'me', text }])
    setInput('')
    setTyping(true)
    timer.current = window.setTimeout(() => {
      const a = answer(text)
      setMsgs((m) => [...m, { from: 'bot', text: a.text, link: a.link }])
      setTyping(false)
    }, 650)
  }

  const goLink = (href: string) => {
    if (href.startsWith('#')) {
      setOpen(false)
      window.setTimeout(() => scrollToId(href.slice(1)), 150)
    } else {
      window.location.href = href
    }
  }

  return (
    <>
      <AnimatePresence>
        {show && !open && (
          <motion.button
            ref={openBtn}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.35 }}
            className="fixed bottom-5 right-5 z-[55] flex items-center gap-3 rounded-full border border-cream/15 bg-ink-2 py-2 pl-2 pr-5 text-sm shadow-[0_10px_40px_rgba(0,0,0,0.6)] transition hover:border-accent"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-accent font-mono text-[11px] font-medium">AI</span>
            Ask {BOT}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label={`Chat with ${BOT}`}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-4 right-4 z-[65] flex h-[min(34rem,80vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-cream/15 bg-ink-2 shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-mono text-[10px]">AI</span>
                <div>
                  <p className="text-sm font-medium">{BOT}</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">answers from this page only</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => {
                  setOpen(false)
                  window.setTimeout(() => openBtn.current?.focus(), 350)
                }}
                className="grid h-8 w-8 place-items-center rounded-full border border-cream/20 hover:border-accent hover:text-accent"
              >
                <IconClose />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.from === 'me' ? 'rounded-br-md bg-accent text-cream' : 'rounded-bl-md bg-cream/10 text-cream'
                    }`}
                  >
                    {m.text}
                    {m.link && (
                      <button
                        type="button"
                        onClick={() => goLink(m.link!.href)}
                        className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-accent underline-offset-4 hover:underline"
                      >
                        {m.link.label} →
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start" aria-label="Typing">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-cream/10 px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="h-1.5 w-1.5 animate-dot rounded-full bg-cream" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="border-t border-cream/10 px-3 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {CHIPS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => ask(c)}
                    className="rounded-full border border-cream/20 px-3 py-1 text-xs transition hover:border-accent hover:text-accent"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  ask(input)
                }}
                className="flex items-center gap-2 py-3"
              >
                <label htmlFor="chat-input" className="sr-only">
                  Ask a question
                </label>
                <input
                  id="chat-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills…"
                  className="min-w-0 flex-1 rounded-full border border-cream/15 bg-ink px-4 py-2.5 text-sm outline-none placeholder:text-cream/30 focus:border-accent"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent transition hover:shadow-[0_0_20px_rgba(47,107,255,0.6)]"
                >
                  <IconSend />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
