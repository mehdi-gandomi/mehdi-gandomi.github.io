import { useTranslation } from '../i18n'
import { useReveal } from '../hooks/useReveal'
import { useEffect, useRef, useState } from 'react'
import { PAGE_MAX_WIDTH } from '../constants/layout'

type Skill = { name: string; level: number }
type SkillGroup = { group: string; skills: Skill[] }

function SkillBar({
  name,
  level,
  levelLabel,
  active,
  delay = 0,
}: {
  name: string
  level: number
  levelLabel: string
  active: boolean
  delay?: number
}) {
  const [filled, setFilled] = useState(0)

  useEffect(() => {
    const timeout = window.setTimeout(() => setFilled(active ? level : 0), active ? delay : 0)
    return () => window.clearTimeout(timeout)
  }, [active, level, delay])

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '0.4rem',
          alignItems: 'center',
        }}
      >
        <span style={{ color: 'var(--body-soft)', fontSize: '0.875rem' }}>{name}</span>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.7rem',
            color: 'var(--accent)',
            textTransform: 'uppercase',
          }}
        >
          {levelLabel}
        </span>
      </div>
      <div
        style={{
          height: 3,
          background: 'var(--border-soft)',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        <div
          className="skill-bar-fill"
          style={{ width: `${filled}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useReveal()
  const gridRef = useRef<HTMLDivElement>(null)
  const { t } = useTranslation()
  const [barsActive, setBarsActive] = useState(false)
  const skillGroups = t('skills.groups', { returnObjects: true }) as SkillGroup[]

  useEffect(() => {
    const el = gridRef.current
    if (!el) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsActive(true)
          obs.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [skillGroups])


  return (
    <section
      id="skills"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('skills.label')}</span>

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
        {t('skills.title')}
      </h2>

      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '2.5rem',
        }}
      >
        {skillGroups.map(group => (
          <div key={group.group}>
            <h3
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.72rem',
                color: 'var(--accent)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid var(--border-soft)',
              }}
            >
              {group.group}
            </h3>
            {group.skills.map((s, skillIndex) => {
              const delay = (skillGroups.slice(0, skillGroups.indexOf(group)).reduce((sum, g) => sum + g.skills.length, 0) + skillIndex) * 60
              return (
                <SkillBar
                  key={s.name}
                  name={s.name}
                  level={s.level}
                  levelLabel={t(
                    s.level >= 80
                      ? 'skills.levels.senior'
                      : s.level >= 50
                        ? 'skills.levels.mid'
                        : 'skills.levels.beginner',
                  )}
                  active={barsActive}
                  delay={delay}
                />
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}
