import { useTranslation } from '../i18n'
import { blogIndexPath, getArticles, type Lang } from '../data/site'
import BlogCard from './BlogCard'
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
          color: 'var(--heading)',
          letterSpacing: '-0.02em',
          marginTop: '0.75rem',
          marginBottom: '3rem',
        }}
      >
        {t('blog.title')}
      </h2>

      <div className="blog-grid">
        {posts.map(post => (
          <BlogCard key={post.slug} lang={lang} post={post} headingLevel={3} />
        ))}
      </div>

      <p style={{ marginTop: '2rem' }}>
        <a
          href={blogIndexPath(lang)}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.75rem',
            color: 'var(--accent)',
            letterSpacing: '0.04em',
          }}
        >
          {t('blog.viewAll')} {t('blog.readMoreArrow')}
        </a>
      </p>
    </section>
  )
}
