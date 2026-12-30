import type { MouseEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '../i18n'
import Nav from '../components/Nav'
import Comments from '../components/Comments'
import { displayName, getArticle, homePath, type Lang, localizeDigits } from '../data/site'
import { BLOG_POST_MAX_WIDTH } from '../constants/layout'

export default function BlogPostPage() {
  const slug = window.location.pathname.match(/\/blog\/([^/]+)\/?$/)?.[1]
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
        <a
          href={home}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: '#8f8f8f',
            letterSpacing: '0.05em',
            marginBottom: '2.5rem',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#4ade80')}
          onMouseLeave={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = '#666')}
        >
          <ArrowLeft size={16} />
          {t('blog.backHome')}
        </a>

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
                    color: '#8f8f8f',
                    letterSpacing: '0.04em',
                  }}
                >
                  {new Date(post.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                  {' · '}
                  {t('blog.readTime', { minutes: localizeDigits(post.readTime, lang) })}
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
                  <a href={lang === 'fa' ? '/fa/' : home} rel="author">
                    {displayName(lang)}
                  </a>
                </p>

                <div
                  className="article-body"
                  dangerouslySetInnerHTML={{ __html: post.html ?? '' }}
                />

                <Comments lang={lang} />
              </article>
          )
        )}
      </main>
    </div>
  )
}
