import { Link, useParams } from 'react-router-dom'
import type { MouseEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import Nav from '../components/Nav'
import { displayName, getArticle, homePath, type Lang } from '../data/site'
import { BLOG_POST_MAX_WIDTH } from '../constants/layout'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const post = slug ? getArticle(lang, slug) : undefined
  const home = homePath(lang)

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Nav />

      <main
        style={{
          maxWidth: BLOG_POST_MAX_WIDTH,
          margin: '0 auto',
          padding: '6rem 2rem 4rem',
          width: '100%',
        }}
      >
        <Link
          to={home}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: '#666',
            letterSpacing: '0.05em',
            marginBottom: '2.5rem',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#4ade80')}
          onMouseLeave={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#666')}
        >
          <ArrowLeft size={16} />
          {t('blog.backHome')}
        </Link>

        {!post ? (
          <p style={{ color: '#888', fontSize: '1rem' }}>{t('blog.notFound')}</p>
        ) : (
          (
              <article>
                <time
                  dateTime={post.date}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.72rem',
                    color: '#555',
                    letterSpacing: '0.04em',
                  }}
                >
                  {new Date(post.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  {' · '}
                  {t('blog.readTime', { minutes: post.readTime })}
                </time>

                <h1
                  style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    fontWeight: 600,
                    color: '#f0f0f0',
                    letterSpacing: '-0.02em',
                    marginTop: '1rem',
                    marginBottom: '2rem',
                    lineHeight: 1.2,
                  }}
                >
                  {post.title}
                </h1>

                <p className="article-byline">
                  <Link to={lang === 'fa' ? '/fa/' : home} rel="author">
                    {displayName(lang)}
                  </Link>
                </p>

                <div
                  className="article-body"
                  dangerouslySetInnerHTML={{ __html: post.html ?? '' }}
                />
              </article>
          )
        )}
      </main>
    </div>
  )
}
