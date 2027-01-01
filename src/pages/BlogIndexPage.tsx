import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useTranslation } from '../i18n'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import BlogCard from '../components/BlogCard'
import {
  articleMatchesSearch,
  blogIndexPath,
  CATEGORIES,
  categoryPath,
  getArticles,
  getCategory,
  type Lang,
  localizeDigits,
} from '../data/site'
import { PAGE_MAX_WIDTH } from '../constants/layout'

export default function BlogIndexPage({ categorySlug }: { categorySlug?: string }) {
  const { t, i18n } = useTranslation()
  const lang: Lang = i18n.language === 'fa' ? 'fa' : 'en'
  const category = categorySlug ? getCategory(categorySlug) : undefined
  const allPosts = getArticles(lang)
  const posts = category
    ? allPosts.filter(post => post.categories.includes(category.slug))
    : allPosts

  const [query, setQuery] = useState(() =>
    typeof window === 'undefined'
      ? ''
      : new URLSearchParams(window.location.search).get('q') ?? '',
  )

  // Keep ?q= in the URL so a search can be shared or bookmarked, without
  // reloading the prerendered page.
  useEffect(() => {
    const url = new URL(window.location.href)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    window.history.replaceState(null, '', url)
  }, [query])

  const visible = useMemo(
    () => posts.filter(post => articleMatchesSearch(post, lang, query)),
    [posts, lang, query],
  )
  const searching = query.trim().length > 0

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
            color: 'var(--heading)',
            letterSpacing: '-0.02em',
            marginTop: '0.75rem',
            marginBottom: '1rem',
            lineHeight: 1.25,
          }}
        >
          {category ? category[lang].name : t('blog.title')}
        </h1>
        <p style={{ color: 'var(--muted)', lineHeight: 1.8, maxWidth: 640, marginBottom: '1.75rem' }}>
          {category ? category[lang].intro : t('blog.indexDescription')}
        </p>

        <div className="blog-toolbar">
          <div className="blog-search">
            <Search size={16} aria-hidden="true" />
            <label className="sr-only" htmlFor="blog-search-input">
              {t('blog.searchLabel')}
            </label>
            <input
              id="blog-search-input"
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder={t('blog.searchPlaceholder')}
              autoComplete="off"
            />
            {searching && (
              <button
                type="button"
                className="blog-search-clear"
                onClick={() => setQuery('')}
                aria-label={t('blog.clearSearch')}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}
          </div>
          <nav className="category-filter" aria-label={t('blog.categoriesLabel')}>
            <a
              href={blogIndexPath(lang)}
              className={!category ? 'category-chip is-active' : 'category-chip'}
              aria-current={!category ? 'page' : undefined}
            >
              {t('blog.allCategories')}
            </a>
            {CATEGORIES.map(item => (
              <a
                key={item.slug}
                href={categoryPath(lang, item.slug)}
                className={category?.slug === item.slug ? 'category-chip is-active' : 'category-chip'}
                aria-current={category?.slug === item.slug ? 'page' : undefined}
              >
                {item[lang].name}
              </a>
            ))}
          </nav>
        </div>

        {searching && (
          <p className="blog-results-count" role="status">
            {t('blog.resultsCount', { count: localizeDigits(visible.length, lang) })}
          </p>
        )}

        {visible.length ? (
          <div className="blog-grid">
            {visible.map(post => (
              <BlogCard key={post.slug} lang={lang} post={post} />
            ))}
          </div>
        ) : (
          <p className="blog-empty">{t('blog.noResults')}</p>
        )}

        <p style={{ marginTop: '3rem', fontSize: '0.85rem' }}>
          <a href={lang === 'fa' ? '/fa/feed.xml' : '/feed.xml'} style={{ color: 'var(--accent)' }}>
            RSS
          </a>
          {' · '}
          <a href={blogIndexPath(lang === 'fa' ? 'en' : 'fa')} hrefLang={lang === 'fa' ? 'en' : 'fa'} style={{ color: 'var(--muted)' }}>
            {lang === 'fa' ? 'English blog' : 'وبلاگ فارسی'}
          </a>
        </p>
      </main>
      <Footer />
    </div>
  )
}
