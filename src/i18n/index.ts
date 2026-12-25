import { alternatePath, langFromPath, loadFallbackArticles, type Lang } from '../data/site'

export type { Lang }

export function normalizeLang(lang: string | undefined): Lang {
  if (!lang) return 'en'
  return lang.toLowerCase().startsWith('fa') ? 'fa' : 'en'
}

// Language comes from the URL (`/fa/...` is Persian). The generator injects
// window.portfolioCopy with the current content/*.json texts for that
// language, so production pages need no translation library and no bundled
// locale texts. The bundled locales are loaded lazily, only as a fallback
// for local development (`npm run dev`) where nothing is injected.
const initialLang = langFromPath(window.location.pathname)

export function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
}
applyDocumentLang(initialLang)

type JsonObject = Record<string, unknown>

let copy: JsonObject = window.portfolioCopy ?? {}

export async function initI18n(): Promise<void> {
  if (!window.portfolioCopy) {
    const locale = initialLang === 'fa'
      ? await import('./locales/fa.json')
      : await import('./locales/en.json')
    copy = locale.default as JsonObject
  }
  if (!window.portfolioArticles?.length) {
    await loadFallbackArticles()
  }
}

export function getCurrentLang(): Lang {
  return initialLang
}

/** Switching language loads the same page in the other language. */
export function setLanguage(lang: Lang) {
  if (lang === getCurrentLang()) return
  window.location.assign(alternatePath(window.location.pathname))
}

type TOptions = Record<string, unknown> & { returnObjects?: boolean }

export function t<T = string>(key: string, options?: TOptions): T {
  let value: unknown = copy
  for (const part of key.split('.')) {
    if (!value || typeof value !== 'object') {
      value = undefined
      break
    }
    value = (value as JsonObject)[part]
  }
  if (typeof value === 'string' && options) {
    return value.replace(/\{\{(\w+)\}\}/g, (match, name: string) =>
      options[name] === undefined ? match : String(options[name]),
    ) as T
  }
  return (value === undefined ? key : value) as T
}

export function useTranslation() {
  return { t, i18n: { language: initialLang } }
}
