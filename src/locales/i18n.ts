import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enLang from './en.json'
import faLang from './fa.json'

export const SUPPORTED_LANGUAGES = ['en', 'fa'] as const
export type Language = (typeof SUPPORTED_LANGUAGES)[number]

const LANGUAGE_STORAGE_KEY = 'bg_language'

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (stored && SUPPORTED_LANGUAGES.includes(stored as Language)) {
      return stored as Language
    }
  } catch {
    /* localStorage unavailable */
  }
  return 'en'
}

/** Mirror the document direction + lang to the active language. */
export function applyDirection(lng: string) {
  const isRtl = lng === 'fa'
  const root = document.documentElement
  root.dir = isRtl ? 'rtl' : 'ltr'
  root.lang = lng
}

const resources = {
  en: { translation: enLang },
  fa: { translation: faLang },
}

i18n.use(initReactI18next).init({
  resources,
  lng: readStoredLanguage(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

// Keep direction + persisted preference in sync with the active language.
i18n.on('languageChanged', (lng) => {
  applyDirection(lng)
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lng)
  } catch {
    /* ignore */
  }
})

applyDirection(i18n.language)

export default i18n
