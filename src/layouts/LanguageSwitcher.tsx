import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/utils/cn'

const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'fa', label: 'فا' },
] as const

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLocale()
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-cream-200 bg-surface p-0.5',
        className,
      )}
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          className={cn(
            'rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer',
            lang === l.code ? 'bg-ink-900 text-cream-50' : 'text-ink-700 hover:bg-cream-100',
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
