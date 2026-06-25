import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { updateProfile } from '@/features/user/userSlice'
import { useLocale } from '@/hooks/useLocale'
import { formatPrice } from '@/utils/price'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'
import { EmptyState } from '@/components/EmptyState'
import type { CustomerInfo, Order, OrderStatus } from '@/types'

type Tab = 'orders' | 'payments' | 'profile'
const tabs: Tab[] = ['orders', 'payments', 'profile']

const statusTone: Record<OrderStatus, 'discount' | 'stock' | 'neutral'> = {
  processing: 'neutral',
  shipped: 'stock',
  delivered: 'discount',
}

function OrdersTab({ orders }: { orders: Order[] }) {
  const { t } = useTranslation()
  const { loc, isRtl } = useLocale()
  const fmt = (v: number) => formatPrice(v, t('common.currency'), isRtl)

  if (orders.length === 0) {
    return (
      <EmptyState
        emoji="🧾"
        title={t('dashboard.orders.empty')}
        action={
          <Link to="/products">
            <Button>{t('common.shopNow')}</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="rounded-card bg-surface p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-bold text-ink-900">{order.id}</span>
              <span className="ms-3 text-sm text-ink-700/60">
                {new Date(order.date).toLocaleDateString(isRtl ? 'fa-IR' : 'en-US')}
              </span>
            </div>
            <Badge tone={statusTone[order.status]}>{t(`dashboard.status.${order.status}`)}</Badge>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-ink-700/80">
            {order.lines.map((l) => (
              <li key={l.productId} className="flex justify-between">
                <span>
                  {loc(l.name)} × {l.qty}
                </span>
                <span>{fmt(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-cream-200 pt-3 font-extrabold text-ink-900">
            <span>{t('dashboard.orders.total')}</span>
            <span>{fmt(order.total)}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

function PaymentsTab({ orders }: { orders: Order[] }) {
  const { t } = useTranslation()
  const { isRtl } = useLocale()
  const fmt = (v: number) => formatPrice(v, t('common.currency'), isRtl)

  if (orders.length === 0) {
    return <EmptyState emoji="💳" title={t('dashboard.payments.empty')} />
  }

  return (
    <div className="overflow-hidden rounded-card bg-surface shadow-card">
      <table className="w-full text-start text-sm">
        <thead className="bg-cream-100 text-ink-700">
          <tr>
            <th className="px-5 py-3 text-start font-semibold">{t('dashboard.orders.order')}</th>
            <th className="px-5 py-3 text-start font-semibold">{t('dashboard.orders.date')}</th>
            <th className="px-5 py-3 text-start font-semibold">{t('dashboard.payments.method')}</th>
            <th className="px-5 py-3 text-end font-semibold">{t('dashboard.payments.amount')}</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-t border-cream-200">
              <td className="px-5 py-3 font-semibold text-ink-900">{o.id}</td>
              <td className="px-5 py-3 text-ink-700/70">
                {new Date(o.date).toLocaleDateString(isRtl ? 'fa-IR' : 'en-US')}
              </td>
              <td className="px-5 py-3 text-ink-700/70">{t(`checkout.${o.paymentMethod}`)}</td>
              <td className="px-5 py-3 text-end font-bold text-ink-900">{fmt(o.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ProfileTab() {
  const { t } = useTranslation()
  const dispatch = useAppDispatch()
  const profile = useAppSelector((s) => s.user)
  const [form, setForm] = useState<CustomerInfo>(profile)
  const [saved, setSaved] = useState(false)

  const inputClass =
    'mt-1 w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm outline-none focus:border-amber-500'

  function set(name: keyof CustomerInfo) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value }))
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault()
    dispatch(updateProfile(form))
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2000)
  }

  return (
    <form onSubmit={handleSave} className="max-w-xl rounded-card bg-surface p-6 shadow-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink-700 sm:col-span-2">
          {t('dashboard.profile.name')}
          <input className={inputClass} value={form.fullName} onChange={set('fullName')} />
        </label>
        <label className="text-sm font-medium text-ink-700">
          {t('dashboard.profile.email')}
          <input type="email" className={inputClass} value={form.email} onChange={set('email')} />
        </label>
        <label className="text-sm font-medium text-ink-700">
          {t('dashboard.profile.phone')}
          <input className={inputClass} value={form.phone} onChange={set('phone')} />
        </label>
        <label className="text-sm font-medium text-ink-700 sm:col-span-2">
          {t('dashboard.profile.address')}
          <input className={inputClass} value={form.address} onChange={set('address')} />
        </label>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <Button type="submit">{t('dashboard.profile.saveChanges')}</Button>
        {saved && (
          <span className="text-sm font-semibold text-brick-500">
            {t('dashboard.profile.saved')}
          </span>
        )}
      </div>
    </form>
  )
}

export default function DashboardPage() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<Tab>('orders')
  const orders = useAppSelector((s) => s.orders.items)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-ink-900">{t('dashboard.title')}</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((tb) => (
          <button
            key={tb}
            type="button"
            onClick={() => setTab(tb)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              tab === tb ? 'bg-ink-900 text-cream-50' : 'bg-surface text-ink-700 hover:bg-cream-100'
            }`}
          >
            {t(`dashboard.tabs.${tb}`)}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'orders' && <OrdersTab orders={orders} />}
        {tab === 'payments' && <PaymentsTab orders={orders} />}
        {tab === 'profile' && <ProfileTab />}
      </div>
    </div>
  )
}
