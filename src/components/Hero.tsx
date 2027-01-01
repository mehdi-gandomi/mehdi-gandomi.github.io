import { useEffect, useRef, useState } from 'react'
import { useTranslation } from '../i18n'
import { Mail, ArrowDown } from 'lucide-react'
import { GithubIcon, LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './Icons'
import HeroTerminal from './HeroTerminal'
import { PAGE_MAX_WIDTH } from '../constants/layout'
import { displayName, type Lang } from '../data/site'

const AVATAR = '/avatar.webp'

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const { t, i18n } = useTranslation()
  const roles = t('hero.roles', { returnObjects: true }) as string[]
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const target = roles[roleIndex] ?? ''
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false)
        setRoleIndex(i => (i + 1) % roles.length)
      }, 0)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex, roles])

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '5rem 2rem 4rem',
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        width: '100%',
        position: 'relative',
      }}
    >
      <div className="hero-grid">
        <div>
          <div className="animate-fade-in-up delay-1">
            <span className="section-label">{t('hero.greeting')}</span>
          </div>

          <h1
            className="animate-fade-in-up delay-2"
            style={{
              fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: 'var(--heading)',
              marginTop: '1rem',
              marginBottom: '0.5rem',
            }}
          >
            {displayName(lang)}
          </h1>

          <div
            className="animate-fade-in-up delay-3"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 'clamp(0.9rem, 2vw, 1.2rem)',
              color: 'var(--accent)',
              marginBottom: '1.5rem',
              minHeight: '1.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>{displayed}</span>
            <span className="cursor-blink" />
          </div>

          <p
            className="animate-fade-in-up delay-4"
            style={{
              maxWidth: 480,
              lineHeight: 1.75,
              color: 'var(--faint)',
              fontSize: '0.95rem',
              marginBottom: '2.25rem',
            }}
          >
            {t('hero.bio')}
          </p>

          <div
            className="animate-fade-in-up delay-5"
            style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}
          >
            <a
              href="#projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.65rem 1.4rem',
                background: 'var(--accent)',
                color: 'var(--bg)',
                borderRadius: 6,
                fontWeight: 500,
                fontSize: '0.875rem',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#22c55e')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--accent)')}
            >
              {t('hero.viewProjects')}
            </a>

            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.65rem 1.4rem',
                background: 'transparent',
                color: 'var(--text)',
                border: '1px solid var(--border-strong)',
                borderRadius: 6,
                fontWeight: 400,
                fontSize: '0.875rem',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--muted)'
                e.currentTarget.style.color = 'var(--heading)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.color = 'var(--text)'
              }}
            >
              {t('hero.contactMe')}
            </a>

            <div style={{ display: 'flex', gap: '0.75rem', marginInlineStart: 4 }}>
              {[
                { href: 'https://github.com/mehdi-gandomi', icon: <GithubIcon size={18} />, label: 'GitHub — mehdi-gandomi' },
                { href: 'https://linkedin.com/in/mehdi-gandomi', icon: <LinkedinIcon size={18} />, label: 'LinkedIn — Mehdi Gandomi' },
                { href: 'https://www.instagram.com/mgandomi.ir/', icon: <InstagramIcon size={18} />, label: 'Instagram — @mgandomi.ir' },
                { href: 'https://t.me/mehdigandomi', icon: <TelegramIcon size={18} />, label: 'Telegram — @mehdigandomi' },
                { href: 'https://wa.me/989389318493', icon: <WhatsAppIcon size={18} />, label: 'WhatsApp — +98 938 931 8493' },
                { href: 'mailto:mgandomi.ir@gmail.com', icon: <Mail size={18} />, label: 'Email — mgandomi.ir@gmail.com' },
              ].map(({ href, icon, label }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 44,
                    height: 44,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--muted)',
                    border: '1px solid var(--border)',
                    borderRadius: 6,
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--accent)'
                    e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--faint)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="hero-avatar-wrap animate-fade-in-up delay-2"
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <img src={AVATAR} alt={displayName(lang)} width={800} height={767} fetchPriority="high" className="hero-avatar" />
        </div>
      </div>

      <HeroTerminal heroRef={heroRef} />

      <a
        href="#about"
        aria-label={t('nav.about')}
        style={{
          position: 'absolute',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--faint)',
          animation: 'fadeInUp 1s 1.5s ease both',
          transition: 'color 0.2s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--border-strong)')}
      >
        <ArrowDown size={20} />
      </a>
    </section>
  )
}
