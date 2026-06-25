import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '@/store/hooks'
import { useLocale } from '@/hooks/useLocale'
import { formatPrice } from '@/utils/price'
import { Button } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { CheckIcon } from '@/components/icons'

export default function OrderSuccessPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { loc, isRtl } = useLocale()
  const order = useAppSelector((s) => s.orders.items.find((o) => o.id === id))

  const symbol = t('common.currency')
  const fmt = (v: number) => formatPrice(v, symbol, isRtl)

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          emoji="📦"
          title={t('dashboard.orders.empty')}
          action={
            <Link to="/products">
              <Button>{t('common.shopNow')}</Button>
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <div className="rounded-card bg-surface p-8 text-center shadow-card">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-amber-500 text-ink-900">
          <CheckIcon width={32} height={32} />
        </div>
        <h1 className="mt-5 text-3xl font-black text-ink-900">{t('success.title')}</h1>
        <p className="mt-2 text-ink-700/70">{t('success.subtitle')}</p>

        <div className="mt-6 flex justify-center gap-8 text-sm">
          <div>
            <div className="text-ink-700/60">{t('success.orderNumber')}</div>
            <div className="font-bold text-ink-900">{order.id}</div>
          </div>
          <div>
            <div className="text-ink-700/60">{t('success.orderDate')}</div>
            <div className="font-bold text-ink-900">
              {new Date(order.date).toLocaleDateString(isRtl ? 'fa-IR' : 'en-US')}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-card bg-cream-100 p-5 text-start">
          <h2 className="font-bold text-ink-900">{t('success.summary')}</h2>
          <ul className="mt-3 space-y-2">
            {order.lines.map((l) => (
              <li key={l.productId} className="flex justify-between gap-2 text-sm">
                <span className="text-ink-700/80">
                  {loc(l.name)} × {l.qty}
                </span>
                <span className="font-semibold text-ink-900">{fmt(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-cream-200 pt-3 font-extrabold text-ink-900">
            <span>{t('common.total')}</span>
            <span>{fmt(order.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/products">
            <Button size="lg">{t('common.continueShopping')}</Button>
          </Link>
          <Link to="/dashboard">
            <Button size="lg" variant="outline">
              {t('success.viewOrders')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
