import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type LanguageItem = { name: string; level: string }

export default function Languages() {
  const ref = useReveal()
  const { t } = useTranslation()
  const items = t('languages.items', { returnObjects: true }) as LanguageItem[]

  return (
    <section
      id="languages"
      ref={ref}
      className="section-reveal"
      style={{ maxWidth: PAGE_MAX_WIDTH, margin: '0 auto', padding: '6rem 2rem', width: '100%' }}
    >
      <span className="section-label">{t('languages.label')}</span>
      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 600,
          color: '#f0f0f0',
          letterSpacing: '-0.02em',
          marginTop: '0.75rem',
          marginBottom: '3rem',
        }}
      >
        {t('languages.title')}
      </h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        {items.map(item => (
          <div
            key={item.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: '#111',
              border: '1px solid #1e1e1e',
              borderRadius: 6,
              padding: '1.25rem 1.5rem',
            }}
          >
            <span style={{ color: '#f0f0f0', fontWeight: 500, fontSize: '0.95rem' }}>{item.name}</span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem',
                color: '#4ade80',
                border: '1px solid #2a3f33',
                borderRadius: 4,
                padding: '0.2rem 0.6rem',
              }}
            >
              {item.level}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
