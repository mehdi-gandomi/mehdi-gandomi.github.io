import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { articlePath, blogIndexPath, getArticles, type Lang } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { PAGE_MAX_WIDTH } from '../constants/layout'

export default function Blog() {
  const ref = useReveal()
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const posts = getArticles(lang)

  return (
    <section
      id="blog"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '6rem 2rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('blog.label')}</span>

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
        {t('blog.title')}
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {posts.map(post => {
          return (
            <Link
              key={post.slug}
              to={articlePath(lang, post.slug)}
              className="project-card"
              style={{ display: 'block' }}
            >
              <time
                dateTime={post.date}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.65rem',
                  color: '#555',
                  letterSpacing: '0.04em',
                }}
              >
                {new Date(post.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
                {' · '}
                {t('blog.readTime', { minutes: post.readTime })}
              </time>

              <h3
                style={{
                  color: '#f0f0f0',
                  fontWeight: 500,
                  fontSize: '1rem',
                  marginTop: '0.75rem',
                  marginBottom: '0.5rem',
                }}
              >
                {post.title}
              </h3>

              <p
                style={{
                  color: '#666',
                  fontSize: '0.85rem',
                  lineHeight: 1.7,
                  marginBottom: '1rem',
                }}
              >
                {post.excerpt}
              </p>

              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.68rem',
                  color: '#4ade80',
                  letterSpacing: '0.04em',
                }}
              >
                {lang === 'fa' ? (
                  <>
                    {t('blog.readMoreArrow')} {t('blog.readMore')}
                  </>
                ) : (
                  <>
                    {t('blog.readMore')} {t('blog.readMoreArrow')}
                  </>
                )}
              </span>
            </Link>
          )
        })}
      </div>

      <p style={{ marginTop: '2rem' }}>
        <Link
          to={blogIndexPath(lang)}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: '#4ade80',
            letterSpacing: '0.04em',
          }}
        >
          {t('blog.viewAll')} {t('blog.readMoreArrow')}
        </Link>
      </p>
    </section>
  )
}
