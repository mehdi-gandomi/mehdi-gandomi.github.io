import { useTranslation } from 'react-i18next'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type EducationItem = { degree: string; school: string; period: string }

export default function Education() {
  const ref = useReveal()
  const { t } = useTranslation()
  const items = t('education.items', { returnObjects: true }) as EducationItem[]

  return (
    <section
      id="education"
      ref={ref}
      className="section-reveal"
      style={{ maxWidth: PAGE_MAX_WIDTH, margin: '0 auto', padding: '6rem 2rem', width: '100%' }}
    >
      <span className="section-label">{t('education.label')}</span>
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
        {t('education.title')}
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {items.map(item => (
          <div
            key={`${item.degree}-${item.period}`}
            style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: 6, padding: '1.5rem' }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem',
                color: '#4ade80',
                letterSpacing: '0.05em',
              }}
            >
              {item.period}
            </span>
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#f0f0f0',
                marginTop: '0.75rem',
                marginBottom: '0.35rem',
              }}
            >
              {item.degree}
            </h3>
            <p style={{ color: '#888', fontSize: '0.875rem', lineHeight: 1.6 }}>{item.school}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
