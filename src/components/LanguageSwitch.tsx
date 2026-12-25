import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getCurrentLang, type Lang } from '../i18n'
import { alternatePath, homePath } from '../data/site'

const options: { value: Lang; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'fa', label: 'فارسی' },
]

export default function LanguageSwitch() {
  const { t } = useTranslation()
  const current = getCurrentLang()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // Each option is a real link to the same page in that language, so the
  // prerendered HTML carries a crawlable alternate-language link.
  const hrefFor = (lang: Lang) =>
    lang === current ? homePath(lang) : alternatePath(window.location.pathname)

  return (
    <div ref={rootRef} className={`lang-dropdown${open ? ' open' : ''}`}>
      <button
        type="button"
        className="lang-dropdown-trigger"
        onClick={() => setOpen(o => !o)}
        aria-label={t('nav.language')}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{current.toUpperCase()}</span>
        <ChevronDown size={14} className="lang-dropdown-chevron" />
      </button>

      <ul className="lang-dropdown-menu" role="listbox">
        {options.map(opt => (
          <li key={opt.value} role="option" aria-selected={current === opt.value}>
            <a
              href={hrefFor(opt.value)}
              hrefLang={opt.value}
              className={`lang-dropdown-option${current === opt.value ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {opt.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
