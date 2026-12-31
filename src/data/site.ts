import categoriesData from '../../content/categories.json'

export type Lang = 'en' | 'fa'

export type Category = {
  slug: string
  fa: { name: string; intro: string }
  en: { name: string; intro: string }
}

export const CATEGORIES: Category[] = categoriesData.items

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find(category => category.slug === slug)
}

export type SiteArticle = {
  slug: string
  date: string
  readTime: number
  title: string
  excerpt?: string
  html?: string
  categories: string[]
  tags: string[]
  cover?: { src: string; alt: string }
  searchText?: string
}

type InjectedArticle = {
  slug: string
  date: string
  readTime: number
  categories?: string[]
  tags?: string[]
  cover?: { src: string; alt: string }
  searchText?: string
  en?: { title: string; excerpt?: string; html?: string } | boolean
  fa?: { title: string; excerpt?: string; html?: string } | boolean
}

declare global {
  interface Window {
    portfolioCopy?: Record<string, unknown>
    portfolioArticles?: InjectedArticle[]
  }
}

/** Language is part of the URL: `/` and `/blog/...` are English, `/fa/...` is Persian. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/fa' || pathname.startsWith('/fa/') ? 'fa' : 'en'
}

export function homePath(lang: Lang): string {
  return lang === 'fa' ? '/fa' : '/'
}

export function articlePath(lang: Lang, slug: string): string {
  return lang === 'fa' ? `/fa/blog/${slug}/` : `/blog/${slug}/`
}

export function blogIndexPath(lang: Lang): string {
  return lang === 'fa' ? '/fa/blog/' : '/blog/'
}

export function categoryPath(lang: Lang, slug: string): string {
  return lang === 'fa' ? `/fa/blog/category/${slug}/` : `/blog/category/${slug}/`
}

export function resumePath(lang: Lang): string {
  return lang === 'fa' ? '/fa/resume/' : '/resume/'
}

/** The same page in the other language, used by the language switcher. */
export function alternatePath(pathname: string): string {
  const lang = langFromPath(pathname)
  const other: Lang = lang === 'fa' ? 'en' : 'fa'
  const category = pathname.match(/\/blog\/category\/([^/]+)\/?$/)?.[1]
  if (category) return categoryPath(other, category)
  const slug = pathname.match(/\/blog\/([^/]+)\/?$/)?.[1]
  if (slug) return articlePath(other, slug)
  if (/^\/(fa\/)?blog\/?$/.test(pathname)) return blogIndexPath(other)
  if (/^\/(fa\/)?resume\/?$/.test(pathname)) return resumePath(other)
  return lang === 'fa' ? '/' : '/fa/'
}

export function displayName(lang: Lang): string {
  return lang === 'fa' ? 'مهدی گندمی' : 'Mehdi Gandomi'
}

/**
 * Search normalization so Persian queries match regardless of keyboard:
 * Arabic ي/ك become Persian ی/ک, ZWNJ and diacritics are dropped, and
 * Persian/Arabic digits become Latin digits.
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/[ً-ٰٟ‌‏‎]/g, '')
    .replace(/[۰-۹]/g, digit => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, digit => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/\s+/g, ' ')
    .trim()
}

export function articleMatchesSearch(article: SiteArticle, lang: Lang, query: string): boolean {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean)
  if (!terms.length) return true
  const categoryNames = article.categories
    .map(slug => getCategory(slug)?.[lang].name ?? slug)
    .join(' ')
  const haystack = normalizeSearchText([
    article.title,
    article.excerpt ?? '',
    article.tags.join(' '),
    categoryNames,
    article.searchText ?? '',
  ].join(' '))
  return terms.every(term => haystack.includes(term))
}

/**
 * Articles injected by scripts/site.mjs from content/articles/*.json.
 * Falls back to the bundled posts so `npm run dev` works without the generator.
 */
type FallbackPost = {
  slug: string
  date: string
  readTime: number
  en: { title: string; excerpt: string; content: string[] }
  fa: { title: string; excerpt: string; content: string[] }
}

let fallbackPosts: FallbackPost[] = []

/** Dev-only fallback posts, loaded lazily so they never ship to production pages. */
export async function loadFallbackArticles(): Promise<void> {
  const { blogPosts } = await import('./blogs')
  fallbackPosts = blogPosts
}

export function getArticles(lang: Lang): SiteArticle[] {
  const injected = typeof window !== 'undefined' ? window.portfolioArticles : undefined
  if (injected?.length) {
    return injected.flatMap(article => {
      const content = article[lang]
      if (!content || typeof content !== 'object') return []
      return [{
        slug: article.slug,
        date: article.date,
        readTime: article.readTime,
        title: content.title,
        excerpt: content.excerpt,
        html: content.html,
        categories: article.categories ?? [],
        tags: article.tags ?? [],
        cover: article.cover,
        searchText: article.searchText,
      }]
    })
  }
  return fallbackPosts.map(post => ({
    slug: post.slug,
    date: post.date,
    readTime: post.readTime,
    title: post[lang].title,
    excerpt: post[lang].excerpt,
    html: post[lang].content.map(paragraph => `<p>${paragraph}</p>`).join('\n'),
    categories: ['development'],
    tags: [],
    searchText: post[lang].content.join(' '),
  }))
}

export function getArticle(lang: Lang, slug: string): SiteArticle | undefined {
  return getArticles(lang).find(article => article.slug === slug)
}

/** Persian pages show Persian digits for UI numbers (read time, year). */
export function localizeDigits(value: number | string, lang: Lang): string {
  const text = String(value)
  return lang === 'fa' ? text.replace(/\d/g, digit => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]) : text
}
