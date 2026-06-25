import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/Button'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <div className="text-7xl">🎲</div>
      <p className="mt-6 text-7xl font-black text-amber-500">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-ink-900">{t('notFound.title')}</h1>
      <p className="mt-2 text-ink-700/70">{t('notFound.subtitle')}</p>
      <Link to="/" className="mt-8">
        <Button size="lg">{t('notFound.cta')}</Button>
      </Link>
    </div>
  )
}
