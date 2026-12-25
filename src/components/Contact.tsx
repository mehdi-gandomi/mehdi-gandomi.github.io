import { Mail, Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { GithubIcon, LinkedinIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

export default function Contact() {
  const ref = useReveal()
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'fa' ? 'fa' : 'en'

  const socials = [
    {
      label: t('contact.socials.email'),
      value: 'mgandomi.ir@gmail.com',
      href: 'mailto:mgandomi.ir@gmail.com',
      icon: <Mail size={18} />,
    },
    {
      label: t('contact.socials.github'),
      value: 'mehdi-gandomi',
      href: 'https://github.com/mehdi-gandomi',
      icon: <GithubIcon size={18} />,
    },
    {
      label: t('contact.socials.linkedin'),
      value: 'mehdi-gandomi',
      href: 'https://linkedin.com/in/mehdi-gandomi',
      icon: <LinkedinIcon size={18} />,
    },
    {
      label: t('contact.socials.instagram'),
      value: lang === 'fa' ? '@mgandomi.ir — مهدی گندمی' : '@mgandomi.ir — Mehdi Gandomi',
      href: 'https://www.instagram.com/mgandomi.ir/',
      icon: <span>IG</span>,
    },
    {
      label: t('contact.socials.telegram'),
      value: 'mehdigandomi',
      href: 'https://t.me/mehdigandomi',
      icon: <span>TG</span>,
    },
    {
      label: t('contact.socials.whatsapp'),
      value: '+98 938 931 8493',
      href: 'https://wa.me/989389318493',
      icon: <span>WA</span>,
    },
    {
      label: t('contact.socials.website'),
      value: 'mgandomi.ir',
      href: 'https://mgandomi.ir',
      icon: <Globe size={18} />,
    },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem 8rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('contact.label')}</span>

      <div style={{ maxWidth: 560, marginTop: '2.5rem' }}>
        <h2
          style={{
            fontSize: '2rem',
            fontWeight: 600,
            color: '#f0f0f0',
            letterSpacing: '-0.02em',
            marginBottom: '1rem',
          }}
        >
          {t('contact.title')}
        </h2>
        <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
          {t('contact.description')}
        </p>

        <a
          href="mailto:mgandomi.ir@gmail.com"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.75rem 1.75rem',
            background: 'transparent',
            color: '#4ade80',
            border: '1px solid #4ade80',
            borderRadius: 6,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.85rem',
            letterSpacing: '0.05em',
            transition: 'background 0.2s ease, color 0.2s ease',
            marginBottom: '3rem',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(74,222,128,0.08)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
          }}
        >
          <Mail size={15} />
          {t('contact.sayHello')}
        </a>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.85rem 1rem',
                background: '#111',
                border: '1px solid #1e1e1e',
                borderRadius: 6,
                transition: 'border-color 0.2s ease, background 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#2e2e2e'
                e.currentTarget.style.background = '#141414'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1e1e1e'
                e.currentTarget.style.background = '#111'
              }}
            >
              <span style={{ color: '#4ade80' }}>{s.icon}</span>
              <div>
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    color: '#555',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: 2,
                  }}
                >
                  {s.label}
                </div>
                <div style={{ color: '#ccc', fontSize: '0.875rem' }}>{s.value}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
