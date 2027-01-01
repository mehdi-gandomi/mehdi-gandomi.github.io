import { useTranslation } from '../i18n'
import { TelegramIcon } from './Icons'
import { blogIndexPath, localizeDigits, resumePath, type Lang } from '../data/site'

export default function Footer() {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'

  const linkStyle = {
    color: 'var(--muted)',
    fontSize: '0.8rem',
    textDecoration: 'none',
  } as const

  return (
    <footer
      style={{
        borderTop: '1px solid var(--surface-2)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <nav
        aria-label="Footer"
        style={{
          display: 'flex',
          gap: '1.5rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '1.25rem',
        }}
      >
        <a href={blogIndexPath(lang)} style={linkStyle}>
          {t('nav.blog')}
        </a>
        <a href={resumePath(lang)} style={linkStyle}>
          {t('resume.title')}
        </a>
        <a href={lang === 'fa' ? '/fa/feed.xml' : '/feed.xml'} style={linkStyle}>
          RSS
        </a>
        <a
          href="https://www.instagram.com/mgandomi.ir/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          {t('contact.socials.instagram')} @mgandomi.ir
        </a>
        <a href="https://github.com/mehdi-gandomi" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          GitHub
        </a>
        <a
          href="https://t.me/dailyautomated"
          target="_blank"
          rel="noopener noreferrer"
          style={{ ...linkStyle, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <TelegramIcon size={14} />
          {t('contact.socials.telegram')} @dailyautomated
        </a>
      </nav>
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.72rem',
          color: 'var(--muted)',
          letterSpacing: '0.06em',
        }}
      >
        {t('footer.designedBy')}{' '}
        <span style={{ color: 'var(--accent)' }}>Mehdi Gandomi</span> · {localizeDigits(new Date().getFullYear(), lang)}
      </p>
    </footer>
  )
}
