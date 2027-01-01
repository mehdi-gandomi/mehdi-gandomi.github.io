import { lazy, Suspense, useState } from 'react'
import { ExternalLink, ZoomIn } from 'lucide-react'
import { useTranslation } from '../i18n'
const ProjectLightbox = lazy(() => import('./ProjectLightbox'))
import { useReveal } from '../hooks/useReveal'
import { getProjectScreenshot } from '../data/projects'
import { PAGE_MAX_WIDTH_WIDE } from '../constants/layout'

type Project = {
  name: string
  tagline: string
  description: string
  link?: string
  image?: string
  stack: string[]
  period: string
}

export default function Projects() {
  const ref = useReveal()
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true }) as Project[]
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const slides = projects
    .map(p => {
      const src = p.image ?? getProjectScreenshot(p.name)
      return src ? { src, alt: p.name, title: p.name, description: p.tagline } : null
    })
    .filter((s): s is NonNullable<typeof s> => s !== null)

  const openLightbox = (projectName: string) => {
    const index = slides.findIndex(s => s.alt === projectName)
    if (index >= 0) setLightboxIndex(index)
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="section-reveal projects-section"
      style={{
        maxWidth: PAGE_MAX_WIDTH_WIDE,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('projects.label')}</span>

      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 600,
          color: 'var(--heading)',
          letterSpacing: '-0.02em',
          marginTop: '0.75rem',
          marginBottom: '2rem',
        }}
      >
        {t('projects.title')}
      </h2>

      <div className="projects-grid">
        {projects.map(project => {
          const screenshot = project.image ?? getProjectScreenshot(project.name)

          return (
            <div key={project.name} className="project-card">
              {screenshot && (
                <button
                  type="button"
                  className="project-screenshot-btn"
                  onClick={() => openLightbox(project.name)}
                  aria-label={t('projects.viewScreenshot', { name: project.name })}
                >
                  <img
                    src={screenshot}
                    alt={`${project.name} — ${project.tagline}`}
                    className="project-screenshot"
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-screenshot-overlay">
                    <ZoomIn size={16} />
                  </span>
                </button>
              )}

              <div className="project-card-header">
                <h3 className="project-card-title">{project.name}</h3>
                {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card-link"
                  aria-label={project.name}
                >
                  <ExternalLink size={13} />
                </a>
                )}
              </div>

              <p className="project-card-tagline">{project.tagline}</p>

              <p className="project-card-desc">{project.description}</p>

              <div className="project-card-tags">
                {project.stack.map(tag => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <span className="project-card-period">{project.period}</span>
            </div>
          )
        })}
      </div>

      {lightboxIndex >= 0 && (
        <Suspense fallback={null}>
          <ProjectLightbox
            index={lightboxIndex}
            slides={slides}
            onClose={() => setLightboxIndex(-1)}
          />
        </Suspense>
      )}
    </section>
  )
}
