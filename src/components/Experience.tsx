import { useTranslation } from '../i18n'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type Job = {
  company: string
  role: string
  period: string
  current: boolean
  description: string
  stack: string[]
}

export default function Experience() {
  const ref = useReveal()
  const { t } = useTranslation()
  const jobs = t('experience.jobs', { returnObjects: true }) as Job[]

  return (
    <section
      id="experience"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('experience.label')}</span>

      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 600,
          color: 'var(--heading)',
          letterSpacing: '-0.02em',
          marginTop: '0.75rem',
          marginBottom: '3rem',
        }}
      >
        {t('experience.title')}
      </h2>

      <div className="experience-timeline">
        {jobs.map((job, i) => (
          <div
            key={job.company}
            className={`experience-timeline-item${job.current ? ' is-current' : ''}${i === jobs.length - 1 ? ' is-last' : ''}`}
          >
            <div className="experience-timeline-track">
              <span className="experience-timeline-dot" />
              {i < jobs.length - 1 && <span className="experience-timeline-line" />}
            </div>

            <div className="experience-timeline-content">
              <div className="experience-timeline-meta">
                <time className="experience-timeline-period">{job.period}</time>
                {job.current && (
                  <span className="experience-timeline-badge">
                    <span className="experience-timeline-badge-dot" />
                    {t('experience.current')}
                  </span>
                )}
              </div>

              <div className="experience-timeline-role">
                <span className="experience-timeline-role-title">{job.role}</span>
                <span className="experience-timeline-at">@</span>
                <span className="experience-timeline-company">{job.company}</span>
              </div>

              <p className="experience-timeline-desc">{job.description}</p>

              <div className="experience-timeline-stack">
                {job.stack.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
