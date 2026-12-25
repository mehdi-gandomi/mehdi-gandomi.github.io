import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import fa from './locales/fa.json'
import { alternatePath, langFromPath, type Lang } from '../data/site'

export type { Lang }

export function normalizeLang(lang: string | undefined): Lang {
  if (!lang) return 'en'
  return lang.toLowerCase().startsWith('fa') ? 'fa' : 'en'
}

export function getCurrentLang(): Lang {
  return normalizeLang(i18n.resolvedLanguage || i18n.language)
}

export function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
}

type JsonObject = Record<string, unknown>

function deepMerge(base: JsonObject, override: JsonObject): JsonObject {
  const result: JsonObject = { ...base }
  for (const [key, value] of Object.entries(override)) {
    const existing = result[key]
    result[key] =
      value && typeof value === 'object' && !Array.isArray(value) &&
      existing && typeof existing === 'object' && !Array.isArray(existing)
        ? deepMerge(existing as JsonObject, value as JsonObject)
        : value
  }
  return result
}

// Language comes from the URL (`/fa/...` is Persian). The generator injects
// window.portfolioCopy with the current content/*.json texts for that
// language; the bundled locales are only a fallback for local development.
const initialLang = langFromPath(window.location.pathname)
applyDocumentLang(initialLang)

const bundled = { en, fa } as unknown as Record<Lang, JsonObject>
const injectedCopy = window.portfolioCopy
const resources = {
  en: { translation: initialLang === 'en' && injectedCopy ? deepMerge(bundled.en, injectedCopy) : bundled.en },
  fa: { translation: initialLang === 'fa' && injectedCopy ? deepMerge(bundled.fa, injectedCopy) : bundled.fa },
}

i18n.use(initReactI18next).init({
  resources,
  lng: initialLang,
  fallbackLng: 'en',
  supportedLngs: ['en', 'fa'],
  load: 'languageOnly',
  interpolation: { escapeValue: false },
})

/** Switching language loads the same page in the other language. */
export function setLanguage(lang: Lang) {
  if (lang === getCurrentLang()) return
  window.location.assign(alternatePath(window.location.pathname))
}

export default i18n
