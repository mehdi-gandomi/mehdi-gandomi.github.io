import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { Terminal, X, Minus } from 'lucide-react'
import { useTranslation } from '../i18n'

type LineKind = 'system' | 'input' | 'output' | 'error' | 'success'

type TerminalLine = {
  id: number
  kind: LineKind
  text: string
}

const COMMANDS = [
  'help',
  'about',
  'whoami',
  'skills',
  'experience',
  'projects',
  'blog',
  'contact',
  'social',
  'status',
  'location',
  'stack',
  'ls',
  'goto',
  'clear',
  'history',
  'neofetch',
  'sudo',
] as const

const SECTIONS = ['about', 'experience', 'projects', 'skills', 'education', 'languages', 'blog', 'contact'] as const

const MOBILE_MQ = '(max-width: 768px)'

let lineId = 0
function nextId() {
  lineId += 1
  return lineId
}

type HeroTerminalProps = {
  heroRef: RefObject<HTMLElement | null>
}

export default function HeroTerminal({ heroRef }: HeroTerminalProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const [inHero, setInHero] = useState(true)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_MQ).matches)
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    (t('hero.terminal.boot', { returnObjects: true }) as string[]).map(text => ({
      id: nextId(),
      kind: 'system' as const,
      text,
    })),
  )

  const prompt = t('hero.terminal.prompt')

  const appendLines = useCallback((entries: { kind: LineKind; text: string }[]) => {
    setLines(prev => [
      ...prev,
      ...entries.map(e => ({ id: nextId(), kind: e.kind, text: e.text })),
    ])
  }, [])

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ)
    const update = () => setIsMobile(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        setInHero(entry.isIntersecting)
        if (!entry.isIntersecting) setOpen(false)
      },
      { threshold: 0.12, rootMargin: '-60px 0px 0px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [heroRef])

  useEffect(() => {
    if (!open || !inHero) return
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
    inputRef.current?.focus()
  }, [lines, open, inHero])

  useEffect(() => {
    if (!open || !inHero) return
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, inHero])

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim()
      if (!trimmed) return

      const parts = trimmed.toLowerCase().split(/\s+/)
      const cmd = parts[0]
      const arg = parts[1]

      appendLines([{ kind: 'input', text: `${prompt} ${trimmed}` }])

      const multiline = (key: string) => {
        const text = t(key)
        return text.split('\n').map(line => ({ kind: 'output' as const, text: line }))
      }

      switch (cmd) {
        case 'help': {
          const rows = t('hero.terminal.help.rows', { returnObjects: true }) as [string, string][]
          appendLines([
            { kind: 'success', text: t('hero.terminal.help.title') },
            ...rows.map(([name, desc]) => ({
              kind: 'output' as const,
              text: `  ${name.padEnd(14)} ${desc}`,
            })),
          ])
          break
        }
        case 'about':
          appendLines(multiline('hero.terminal.about'))
          break
        case 'whoami':
          appendLines(multiline('hero.terminal.whoami'))
          break
        case 'skills':
          appendLines(multiline('hero.terminal.skills'))
          break
        case 'experience':
          appendLines(multiline('hero.terminal.experience'))
          break
        case 'projects':
          appendLines(multiline('hero.terminal.projects'))
          break
        case 'blog':
          appendLines(multiline('hero.terminal.blog'))
          break
        case 'contact':
          appendLines(multiline('hero.terminal.contact'))
          break
        case 'social':
          appendLines(multiline('hero.terminal.social'))
          break
        case 'status':
          appendLines([{ kind: 'success', text: t('hero.terminal.status') }])
          break
        case 'location':
          appendLines([{ kind: 'output', text: t('hero.terminal.location') }])
          break
        case 'stack':
          appendLines(multiline('hero.terminal.stack'))
          break
        case 'ls':
          appendLines([
            { kind: 'output', text: 'about/  experience/  projects/  skills/  education/  languages/  blog/  contact/' },
            { kind: 'system', text: t('hero.terminal.lsHint') },
          ])
          break
        case 'goto': {
          if (!arg || !SECTIONS.includes(arg as (typeof SECTIONS)[number])) {
            appendLines([{ kind: 'error', text: t('hero.terminal.gotoUnknown') }])
            break
          }
          appendLines([{ kind: 'success', text: t('hero.terminal.goto', { section: arg }) }])
          window.setTimeout(() => scrollToSection(arg), 400)
          break
        }
        case 'clear':
          setLines([])
          break
        case 'history':
          if (history.length === 0) {
            appendLines([{ kind: 'system', text: t('hero.terminal.historyEmpty') }])
          } else {
            appendLines(
              history.map((h, i) => ({ kind: 'output' as const, text: `  ${i + 1}  ${h}` })),
            )
          }
          break
        case 'neofetch':
          appendLines(multiline('hero.terminal.neofetch'))
          break
        case 'sudo':
          appendLines([{ kind: 'success', text: t('hero.terminal.sudo') }])
          break
        default:
          appendLines([{ kind: 'error', text: t('hero.terminal.unknown', { cmd }) }])
      }
    },
    [appendLines, history, prompt, t],
  )

  const handleSubmit = () => {
    const value = input.trim()
    if (!value) return

    setHistory(prev => [...prev, value])
    setHistoryIndex(-1)
    runCommand(value)
    setInput('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
      return
    }

    if (e.key === 'Tab') {
      e.preventDefault()
      const match = COMMANDS.find(c => c.startsWith(input.toLowerCase()))
      if (match) setInput(match)
      return
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1)
      setHistoryIndex(next)
      setInput(history[next])
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex === -1) return
      const next = historyIndex + 1
      if (next >= history.length) {
        setHistoryIndex(-1)
        setInput('')
      } else {
        setHistoryIndex(next)
        setInput(history[next])
      }
    }
  }

  const toggleOpen = () => {
    setOpen(prev => {
      const next = !prev
      if (next) requestAnimationFrame(() => inputRef.current?.focus())
      return next
    })
  }

  if (!inHero) return null

  const showPanel = open && inHero
  const showLauncher = isMobile || !open

  return (
    <div
      dir="ltr"
      className={`hero-terminal-dock${showPanel ? ' is-open' : ''}${inHero ? ' is-visible' : ''}${isMobile ? ' is-mobile' : ' is-desktop'}`}
    >
      {showPanel && (
        <div
          className="hero-terminal-panel"
          role="dialog"
          aria-label={t('hero.terminal.title')}
          onClick={e => e.stopPropagation()}
        >
          <div className="hero-terminal-chrome">
            <div className="hero-terminal-dots">
              <button
                type="button"
                className="hero-terminal-dot hero-terminal-dot--red"
                onClick={() => setOpen(false)}
                aria-label={t('hero.terminal.close')}
              />
              <span className="hero-terminal-dot hero-terminal-dot--yellow" />
              <span className="hero-terminal-dot hero-terminal-dot--green" />
            </div>
            <span className="hero-terminal-title">{t('hero.terminal.title')}</span>
            <button
              type="button"
              className="hero-terminal-minimize"
              onClick={() => setOpen(false)}
              aria-label={t('hero.terminal.minimize')}
            >
              <Minus size={14} />
            </button>
          </div>

          <div ref={bodyRef} className="hero-terminal-body">
            {lines.map(line => (
              <div key={line.id} className={`hero-terminal-line hero-terminal-line--${line.kind}`}>
                {line.text}
              </div>
            ))}
          </div>

          <div className="hero-terminal-input-row" onClick={() => inputRef.current?.focus()}>
            <span className="hero-terminal-prompt">{prompt}</span>
            <span className="hero-terminal-input-wrap">
              <span className="hero-terminal-input-mirror" aria-hidden="true">
                {input}
                <span className="hero-terminal-cursor" />
              </span>
              <input
                ref={inputRef}
                dir="ltr"
                type="text"
                className="hero-terminal-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                aria-label={t('hero.terminal.inputLabel')}
              />
            </span>
          </div>
        </div>
      )}

      {showLauncher && inHero && (
        <button
          type="button"
          className="hero-terminal-launcher"
          onClick={toggleOpen}
          aria-expanded={open}
          aria-label={open ? t('hero.terminal.minimize') : t('hero.terminal.open')}
        >
          <span className="hero-terminal-launcher-icon">
            {open && isMobile ? <X size={18} /> : <Terminal size={18} />}
          </span>
          {!isMobile && (
            <span className="hero-terminal-launcher-teaser">
              <span className="hero-terminal-launcher-prompt">{prompt}</span>
              <span className="hero-terminal-launcher-cursor" aria-hidden="true" />
            </span>
          )}
        </button>
      )}
    </div>
  )
}
