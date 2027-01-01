import { useTranslation } from '../i18n'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type InfoItem = {
  label: string
  value: string
  link?: string
  accent?: boolean
}

export default function About() {
  const ref = useReveal()
  const { t } = useTranslation()

  const infoItems: InfoItem[] = [
    { label: t('about.info.location'), value: t('about.info.locationValue') },
    {
      label: t('about.info.email'),
      value: t('about.info.emailValue'),
      link: 'mailto:mgandomi.ir@gmail.com',
    },
    {
      label: t('about.info.phone'),
      value: t('about.info.phoneValue'),
      link: 'tel:+989389318493',
    },
    {
      label: t('about.info.website'),
      value: t('about.info.websiteValue'),
      link: 'https://mgandomi.ir',
    },
    { label: t('about.info.focus'), value: t('about.info.focusValue') },
    { label: t('about.info.status'), value: t('about.info.statusValue'), accent: true },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('about.label')}</span>

      <div className="about-grid">
        <div>
          <h2
            style={{
              fontSize: '2rem',
              fontWeight: 600,
              color: 'var(--heading)',
              letterSpacing: '-0.02em',
              marginBottom: '1.25rem',
            }}
          >
            {t('about.title')}
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1rem' }}>{t('about.p1')}</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1rem' }}>{t('about.p2')}</p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8 }}>{t('about.p3')}</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {infoItems.map(item => (
            <div
              key={item.label}
              style={{
                display: 'flex',
                gap: '1rem',
                padding: '0.85rem 1rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                alignItems: 'center',
              }}
            >
              <span className="about-info-label">{item.label}</span>
              {item.link ? (
                <a
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{
                    color: item.accent ? 'var(--accent)' : 'var(--body-soft)',
                    fontSize: '0.875rem',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                  onMouseLeave={e =>
                    (e.currentTarget.style.color = item.accent ? 'var(--accent)' : 'var(--body-soft)')
                  }
                >
                  {item.value}
                </a>
              ) : (
                <span style={{ color: item.accent ? 'var(--accent)' : 'var(--body-soft)', fontSize: '0.875rem' }}>
                  {item.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
