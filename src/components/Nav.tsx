import { useState, useEffect, useMemo, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { useTranslation } from '../i18n'
import LanguageSwitch from './LanguageSwitch'
import ThemeToggle from './ThemeToggle'
import { getCurrentLang } from '../i18n'
import { homePath } from '../data/site'

const sectionKeys = ['about', 'experience', 'projects', 'skills', 'education', 'languages', 'blog', 'contact'] as const

export default function Nav() {
  const { t } = useTranslation()
  const location = window.location
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuAnimKey, setMenuAnimKey] = useState(0)

  const home = homePath(getCurrentLang())
  const links = useMemo(
    () =>
      sectionKeys.map(key => ({
        href: `${home === '/' ? '' : home}/#${key}`,
        id: key,
        label: t(`nav.${key}`),
      })),
    [t, home],
  )

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = [...sectionKeys].reverse()
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleHomeClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false)

    if (location.pathname !== home && location.pathname !== `${home}/`) return

    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.history.replaceState(null, '', home)
    setActive('')
  }

  const handleNavLinkClick = () => {
    setMenuOpen(false)
  }

  const hamburger = (
    <button
      type="button"
      className="nav-hamburger"
      onClick={() => {
            if (!menuOpen) setMenuAnimKey(k => k + 1)
            setMenuOpen(open => !open)
          }}
      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={menuOpen}
    >
      {menuOpen ? <X size={22} /> : <Menu size={22} />}
    </button>
  )

  const langSwitch = (
    <div className="nav-controls">
      <ThemeToggle />
      <div className="nav-lang-switch nav-lang-switch--mobile">
        <LanguageSwitch />
      </div>
    </div>
  )

  return (
    <>
      <nav
        className={`site-nav${scrolled ? ' scrolled' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'background 0.3s ease, border-color 0.3s ease',
          background: scrolled ? 'var(--nav-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-soft)' : '1px solid transparent',
        }}
      >
        <div className="nav-inner">
          {/* Desktop */}
          <a href={home} onClick={handleHomeClick} className="nav-brand nav-brand--desktop">
            Mehdi Gandomi
          </a>

          <div className="nav-desktop">
            <div className="nav-links">
              {links.map(l => (
                <a
                  key={l.id}
                  href={l.href}
                  className={`nav-link${active === l.id ? ' active' : ''}`}
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="nav-controls">
              <ThemeToggle />
              <div className="nav-lang-switch nav-lang-switch--desktop">
                <LanguageSwitch />
              </div>
            </div>
          </div>

          {/* Mobile: start/end flip visually via html dir — LTR: hamburger|name|lang — RTL: lang|name|hamburger */}
          <div className="nav-mobile-bar">
            <div className="nav-mobile-slot nav-mobile-slot--start">
              {hamburger}
            </div>
            <a href={home} onClick={handleHomeClick} className="nav-brand nav-brand--mobile">
              Mehdi Gandomi
            </a>
            <div className="nav-mobile-slot nav-mobile-slot--end">
              {langSwitch}
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`nav-overlay${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <aside className={`nav-sidebar${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <div className="nav-sidebar-header">
          <span className="nav-sidebar-title">{t('nav.menu')}</span>
          <button
            type="button"
            className="nav-sidebar-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav key={menuAnimKey} className="nav-sidebar-links">
          {links.map(l => (
            <a
              key={l.id}
              href={l.href}
              className={`nav-sidebar-link${active === l.id ? ' active' : ''}`}
              onClick={handleNavLinkClick}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  )
}
