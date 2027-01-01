import { useTranslation } from '../i18n'
import {
  articlePath,
  categoryPath,
  getCategory,
  type Lang,
  type SiteArticle,
  localizeDigits,
} from '../data/site'

export function CategoryChips({ lang, categories }: { lang: Lang; categories: string[] }) {
  if (!categories.length) return null
  return (
    <span className="category-chips">
      {categories.map(slug => {
        const category = getCategory(slug)
        if (!category) return null
        return (
          <a key={slug} href={categoryPath(lang, slug)} className="category-chip">
            {category[lang].name}
          </a>
        )
      })}
    </span>
  )
}

export default function BlogCard({
  lang,
  post,
  headingLevel = 2,
}: {
  lang: Lang
  post: SiteArticle
  headingLevel?: 2 | 3
}) {
  const { t } = useTranslation()
  const Heading = headingLevel === 3 ? 'h3' : 'h2'
  return (
    <article className="project-card blog-card">
      {post.cover && (
        <a href={articlePath(lang, post.slug)} className="blog-card-cover" tabIndex={-1} aria-hidden="true">
          <img src={post.cover.src} alt={post.cover.alt} loading="lazy" width={1200} height={630} />
        </a>
      )}
      <div className="blog-card-meta">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString(lang === 'fa' ? 'fa-IR' : 'en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
          {' · '}
          {t('blog.readTime', { minutes: localizeDigits(post.readTime, lang) })}
        </time>
        <CategoryChips lang={lang} categories={post.categories} />
      </div>
      <Heading className="blog-card-title">
        <a href={articlePath(lang, post.slug)}>{post.title}</a>
      </Heading>
      <p className="blog-card-excerpt">{post.excerpt}</p>
      <a href={articlePath(lang, post.slug)} className="blog-card-more">
        {lang === 'fa' ? (
          <>
            {t('blog.readMoreArrow')} {t('blog.readMore')}
          </>
        ) : (
          <>
            {t('blog.readMore')} {t('blog.readMoreArrow')}
          </>
        )}
      </a>
    </article>
  )
}
