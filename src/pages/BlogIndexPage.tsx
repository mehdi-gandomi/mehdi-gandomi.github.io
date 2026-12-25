import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import { articlePath, blogIndexPath, getArticles, type Lang } from '../data/site'
import { PAGE_MAX_WIDTH } from '../constants/layout'

export default function BlogIndexPage() {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const posts = getArticles(lang)

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Nav />
      <main
        style={{
          maxWidth: PAGE_MAX_WIDTH,
          margin: '0 auto',
          padding: '8rem 2rem 6rem',
          width: '100%',
        }}
      >
        <span className="section-label">{t('blog.label')}</span>
        <h1
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.6rem)',
            fontWeight: 600,
            color: '#f0f0f0',
            letterSpacing: '-0.02em',
            marginTop: '0.75rem',
            marginBottom: '1rem',
            lineHeight: 1.25,
          }}
        >
          {t('blog.title')}
        </h1>
        <p style={{ color: '#888', lineHeight: 1.8, maxWidth: 640, marginBottom: '3rem' }}>
          {t('blog.indexDescription')}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {posts.map(post => (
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
              <h2
                style={{
                  color: '#f0f0f0',
                  fontWeight: 500,
                  fontSize: '1.05rem',
                  marginTop: '0.75rem',
                  marginBottom: '0.5rem',
                  lineHeight: 1.5,
                }}
              >
                {post.title}
              </h2>
              <p style={{ color: '#777', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1rem' }}>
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
          ))}
        </div>

        <p style={{ marginTop: '3rem', fontSize: '0.85rem' }}>
          <a href={lang === 'fa' ? '/fa/feed.xml' : '/feed.xml'} style={{ color: '#4ade80' }}>
            RSS
          </a>
          {' · '}
          <Link to={blogIndexPath(lang === 'fa' ? 'en' : 'fa')} hrefLang={lang === 'fa' ? 'en' : 'fa'} style={{ color: '#888' }}>
            {lang === 'fa' ? 'English blog' : 'وبلاگ فارسی'}
          </Link>
        </p>
      </main>
      <Footer />
    </div>
  )
}
