import { useTranslation } from 'react-i18next'
import type { Localized } from '@/types'
import type { Language } from '@/locales/i18n'

/**
 * Convenience hook exposing the active language, an RTL flag, and a
 * `loc()` helper that resolves a bilingual {@link Localized} field.
 */
export function useLocale() {
  const { i18n } = useTranslation()
  const lang = (i18n.language as Language) ?? 'en'
  const isRtl = lang === 'fa'

  const loc = (value: Localized) => value[lang] ?? value.en

  const setLang = (next: Language) => i18n.changeLanguage(next)

  return { lang, isRtl, loc, setLang }
}
