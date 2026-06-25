import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/Button'

export default function ContactPage() {
  const { t } = useTranslation()
  const [sent, setSent] = useState(false)

  const inputClass =
    'mt-1 w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm outline-none focus:border-amber-500'

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-extrabold text-ink-900">{t('contact.title')}</h1>
          <p className="mt-2 max-w-md text-ink-700/70">{t('contact.subtitle')}</p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
              window.setTimeout(() => setSent(false), 2500)
            }}
            className="mt-8 space-y-4 rounded-card bg-surface p-6 shadow-card"
          >
            <label className="block text-sm font-medium text-ink-700">
              {t('contact.name')}
              <input required className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-ink-700">
              {t('contact.email')}
              <input required type="email" className={inputClass} />
            </label>
            <label className="block text-sm font-medium text-ink-700">
              {t('contact.message')}
              <textarea required rows={5} className={`${inputClass} resize-none`} />
            </label>
            <div className="flex items-center gap-3">
              <Button type="submit">{t('contact.send')}</Button>
              {sent && (
                <span className="text-sm font-semibold text-brick-500">✓ {t('contact.send')}</span>
              )}
            </div>
          </form>
        </div>

        <div className="rounded-card bg-ink-900 p-8 text-cream-50">
          <h2 className="text-xl font-bold text-amber-400">{t('contact.infoTitle')}</h2>
          <dl className="mt-6 space-y-5 text-sm">
            <div>
              <dt className="text-cream-100/60">{t('checkout.address')}</dt>
              <dd className="mt-1 font-semibold">{t('contact.address')}</dd>
            </div>
            <div>
              <dt className="text-cream-100/60">{t('checkout.phone')}</dt>
              <dd className="mt-1 font-semibold">{t('contact.phone')}</dd>
            </div>
            <div>
              <dt className="text-cream-100/60">⏰</dt>
              <dd className="mt-1 font-semibold">{t('contact.hours')}</dd>
            </div>
          </dl>
          <div className="mt-8 aspect-video w-full rounded-card bg-cream-50/5 grid place-items-center text-5xl">
            🗺️
          </div>
        </div>
      </div>
    </div>
  )
}
