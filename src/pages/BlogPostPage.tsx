import type { MouseEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useTranslation } from '../i18n'
import Nav from '../components/Nav'
import Comments from '../components/Comments'
import BlogCard, { CategoryChips } from '../components/BlogCard'
import {
  blogIndexPath,
  categoryPath,
  displayName,
  getArticle,
  getArticles,
  getCategory,
  homePath,
  type Lang,
  localizeDigits,
} from '../data/site'
import { BLOG_POST_MAX_WIDTH, PAGE_MAX_WIDTH } from '../constants/layout'

export default function BlogPostPage() {
  const slug = window.location.pathname.match(/\/blog\/([^/]+)\/?$/)?.[1]
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const post = slug ? getArticle(lang, slug) : undefined
  const home = homePath(lang)
  const primaryCategory = post?.categories[0] ? getCategory(post.categories[0]) : undefined
  const related = post
    ? getArticles(lang)
        .filter(item => item.slug !== post.slug)
        .map(item => ({
          item,
          score:
            item.categories.filter(slugItem => post.categories.includes(slugItem)).length * 2 +
            item.tags.filter(tag => post.tags.includes(tag)).length,
        }))
        .filter(({ score }) => score > 0)
        .sort((a, b) => b.score - a.score || b.item.date.localeCompare(a.item.date))
        .slice(0, 3)
        .map(({ item }) => item)
    : []

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <Nav />

      <main
        style={{
          maxWidth: BLOG_POST_MAX_WIDTH,
          margin: '0 auto',
          padding: '4.75rem 1.25rem 3rem',
          width: '100%',
        }}
      >
        <a
          href={blogIndexPath(lang)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: 'var(--muted)',
            letterSpacing: '0.05em',
            marginBottom: '0.75rem',
            transition: 'color 0.2s ease',
          }}
          onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'var(--accent)')}
          onMouseLeave={(e: MouseEvent<HTMLAnchorElement>) => (e.currentTarget.style.color = 'var(--faint)')}
        >
          <ArrowLeft size={16} />
          {t('blog.backToBlog')}
        </a>

        {!post ? (
          <p style={{ color: 'var(--muted)', fontSize: '1rem' }}>{t('blog.notFound')}</p>
        ) : (
          <article>
            <nav className="article-breadcrumb" aria-label="Breadcrumb">
              <a href={home}>{displayName(lang)}</a>
              <span aria-hidden="true">/</span>
              <a href={blogIndexPath(lang)}>{t('blog.title')}</a>
              {primaryCategory && (
                <>
                  <span aria-hidden="true">/</span>
                  <a href={categoryPath(lang, primaryCategory.slug)}>
                    {primaryCategory[lang].name}
                  </a>
                </>
              )}
            </nav>

            <div className="blog-card-meta">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
                {' · '}
                {t('blog.readTime', { minutes: localizeDigits(post.readTime, lang) })}
              </time>
              <CategoryChips lang={lang} categories={post.categories} />
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 600,
                color: 'var(--heading)',
                letterSpacing: '-0.02em',
                marginTop: '0.6rem',
                marginBottom: '0.75rem',
                lineHeight: 1.35,
              }}
            >
              {post.title}
            </h1>

            <p className="article-byline">
              <a href={lang === 'fa' ? '/fa/' : home} rel="author">
                {displayName(lang)}
              </a>
            </p>

            {post.cover && (
              <figure className="article-cover">
                <img
                  src={post.cover.src}
                  alt={post.cover.alt}
                  width={1200}
                  height={630}
                  fetchPriority="high"
                />
              </figure>
            )}

            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: post.html ?? '' }}
            />

            {post.tags.length > 0 && (
              <p className="article-tags">
                <span className="sr-only">{t('blog.tagsLabel')}: </span>
                {post.tags.map(tag => (
                  <a
                    key={tag}
                    href={`${blogIndexPath(lang)}?q=${encodeURIComponent(tag)}`}
                    className="article-tag"
                  >
                    #{tag}
                  </a>
                ))}
              </p>
            )}

            <aside className="article-cta">
              <h2>{t('blog.ctaTitle')}</h2>
              <p>{t('blog.ctaText')}</p>
              <div className="article-cta-actions">
                <a className="article-cta-primary" href={lang === 'fa' ? '/fa/#contact' : '/#contact'}>
                  {t('blog.ctaButton')}
                </a>
                <a className="article-cta-secondary" href={lang === 'fa' ? '/fa/#services' : '/#services'}>
                  {t('blog.ctaServices')}
                </a>
              </div>
            </aside>

            <Comments lang={lang} />
          </article>
        )}
      </main>

      {post && related.length > 0 && (
        <section
          className="related-articles"
          style={{ maxWidth: PAGE_MAX_WIDTH, margin: '0 auto', padding: '0 2rem 5rem', width: '100%' }}
        >
          <h2>{t('blog.relatedTitle')}</h2>
          <div className="blog-grid">
            {related.map(item => (
              <BlogCard key={item.slug} lang={lang} post={item} headingLevel={3} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
