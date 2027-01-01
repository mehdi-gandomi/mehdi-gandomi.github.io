import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTranslation } from '../i18n'

export const THEME_STORAGE_KEY = 'mgandomi-theme'

type Theme = 'dark' | 'light'

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

// Sun in dark mode (tap for day), moon in light mode (tap for night).
// Both icons render; CSS shows the right one per html[data-theme], so the
// prerendered snapshot never flashes the wrong icon.
export default function ThemeToggle() {
  const { t } = useTranslation()
  const [theme, setTheme] = useState<Theme>(currentTheme)
  const label = theme === 'dark' ? t('nav.themeLight') : t('nav.themeDark')

  // Follow live OS theme changes only while the visitor has not made a
  // manual choice; a saved choice always wins.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(THEME_STORAGE_KEY)
      } catch {
        saved = null
      }
      if (saved === 'light' || saved === 'dark') return
      const next: Theme = media.matches ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Private mode etc.: theme still applies for this page view.
    }
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === 'light'}
      title={label}
    >
      <Sun size={18} className="icon-sun" aria-hidden="true" />
      <Moon size={18} className="icon-moon" aria-hidden="true" />
    </button>
  )
}
