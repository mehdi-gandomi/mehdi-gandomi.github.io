import { ArrowLeft, ArrowRight, Code2, Globe, PhoneCall, Rocket, Smartphone } from 'lucide-react'
import { useTranslation } from '../i18n'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type Service = {
  title: string
  description: string
  stack: string[]
}

const icons = [Code2, Globe, Smartphone, Rocket, PhoneCall]
const gradients = [
  'linear-gradient(135deg,var(--accent),#16a34a)',
  'linear-gradient(135deg,#60a5fa,#2563eb)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
  'linear-gradient(135deg,#fbbf24,#f97316)',
  'linear-gradient(135deg,#5eead4,#0891b2)',
]

export default function Services() {
  const ref = useReveal()
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'fa' ? 'fa' : 'en'
  const items = t<Service[]>('services.items', { returnObjects: true })

  return (
    <section
      id="services"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('services.label')}</span>

      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 600,
          color: 'var(--heading)',
          letterSpacing: '-0.02em',
          marginTop: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        {t('services.title')}
      </h2>
      <p style={{ color: 'var(--muted)', lineHeight: 1.8, maxWidth: 640, marginBottom: '3rem' }}>
        {t('services.description')}
      </p>

      <div className="services-grid">
        {items.map((item, i) => {
          const Icon = icons[i % icons.length]
          return (
            <div key={item.title} className="project-card service-card">
              <span
                className="service-icon"
                style={{ background: gradients[i % gradients.length] }}
                aria-hidden="true"
              >
                <Icon size={24} color="#fff" />
              </span>
              <h3 style={{ color: 'var(--heading)', fontWeight: 500, fontSize: '1.05rem', marginBottom: '0.5rem' }}>
                {item.title}
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.88rem', lineHeight: 1.75, marginBottom: '1rem' }}>
                {item.description}
              </p>
              <div className="project-card-tags">
                {item.stack.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <p style={{ marginTop: '2.5rem' }}>
        <a
          href="#contact"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.5rem',
            background: 'var(--accent)',
            color: 'var(--bg)',
            borderRadius: 6,
            fontWeight: 500,
            fontSize: '0.875rem',
            textDecoration: 'none',
          }}
        >
          {t('services.cta')}
          {lang === 'fa' ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
        </a>
      </p>
    </section>
  )
}
