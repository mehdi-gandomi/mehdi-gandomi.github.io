import { Printer } from 'lucide-react'
import { useTranslation } from '../i18n'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { displayName, type Lang } from '../data/site'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type Job = { company: string; role: string; period: string; description: string; stack: string[] }
type Project = { name: string; tagline: string; period: string; stack: string[] }
type SkillGroup = { group: string; skills: { name: string; level: number }[] }
type Education = { degree: string; school: string; period: string }
type LanguageItem = { name: string; level: string }

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default function ResumePage() {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const jobs = t<Job[]>('experience.jobs', { returnObjects: true })
  const projects = t<Project[]>('projects.items', { returnObjects: true })
  const groups = t<SkillGroup[]>('skills.groups', { returnObjects: true })
  const education = t<Education[]>('education.items', { returnObjects: true })
  const languages = t<LanguageItem[]>('languages.items', { returnObjects: true })
  const roles = t<string[]>('hero.roles', { returnObjects: true })

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="no-print">
        <Nav />
      </div>
      <main
        className="resume-main"
        style={{
          maxWidth: PAGE_MAX_WIDTH,
          margin: '0 auto',
          padding: '8rem 2rem 6rem',
          width: '100%',
        }}
      >
        <div className="resume-head">
          <div>
            <h1>{displayName(lang)}</h1>
            <p className="resume-role">{roles[0]}</p>
            <p className="resume-contact">
              {t('about.info.locationValue')} · mgandomi.ir@gmail.com · +98 938 931 8493 ·
              mgandomi.ir · github.com/mehdi-gandomi · instagram.com/mgandomi.ir
            </p>
          </div>
          <button type="button" className="resume-print no-print" onClick={() => window.print()}>
            <Printer size={16} />
            {t('resume.print')}
          </button>
        </div>

        <Section title={t('resume.summary')}>
          <p>{t('hero.bio')}</p>
        </Section>

        <Section title={t('resume.experience')}>
          {jobs.map(job => (
            <article key={job.company} className="resume-item">
              <div className="resume-item-head">
                <h3>
                  {job.role} @ {job.company}
                </h3>
                <time>{job.period}</time>
              </div>
              <p>{job.description}</p>
              <p className="resume-stack">{job.stack.join(' · ')}</p>
            </article>
          ))}
        </Section>

        <Section title={t('resume.projects')}>
          {projects.map(project => (
            <article key={project.name} className="resume-item">
              <div className="resume-item-head">
                <h3>
                  {project.name} — {project.tagline}
                </h3>
                <time>{project.period}</time>
              </div>
              <p className="resume-stack">{project.stack.join(' · ')}</p>
            </article>
          ))}
        </Section>

        <Section title={t('resume.skills')}>
          {groups.map(group => (
            <p key={group.group}>
              <strong>{group.group}:</strong> {group.skills.map(skill => skill.name).join(', ')}
            </p>
          ))}
        </Section>

        <Section title={t('resume.education')}>
          {education.map(item => (
            <article key={item.school} className="resume-item">
              <div className="resume-item-head">
                <h3>
                  {item.degree} — {item.school}
                </h3>
                <time>{item.period}</time>
              </div>
            </article>
          ))}
        </Section>

        <Section title={t('resume.languages')}>
          {languages.map(item => (
            <p key={item.name}>
              {item.name} — {item.level}
            </p>
          ))}
        </Section>
      </main>
      <div className="no-print">
        <Footer />
      </div>
    </div>
  )
}
