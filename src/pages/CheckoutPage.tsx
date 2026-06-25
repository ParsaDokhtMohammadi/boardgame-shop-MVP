import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  selectCartLines,
  selectCartShipping,
  selectCartSubtotal,
  selectCartTotal,
} from '@/features/cart/selectors'
import { clearCart } from '@/features/cart/cartSlice'
import { placeOrder } from '@/features/orders/ordersSlice'
import { updateProfile } from '@/features/user/userSlice'
import { productById } from '@/data/products'
import { useLocale } from '@/hooks/useLocale'
import { formatPrice } from '@/utils/price'
import { Button } from '@/components/Button'
import type { CustomerInfo, OrderLine, PaymentMethod } from '@/types'

const paymentMethods: PaymentMethod[] = ['card', 'paypal', 'cod']

export default function CheckoutPage() {
  const { t } = useTranslation()
  const { loc, isRtl } = useLocale()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const lines = useAppSelector(selectCartLines)
  const subtotal = useAppSelector(selectCartSubtotal)
  const shipping = useAppSelector(selectCartShipping)
  const total = useAppSelector(selectCartTotal)
  const profile = useAppSelector((s) => s.user)

  const [form, setForm] = useState<CustomerInfo>(profile)
  const [payment, setPayment] = useState<PaymentMethod>('card')

  const symbol = t('common.currency')
  const fmt = (v: number) => formatPrice(v, symbol, isRtl)

  if (lines.length === 0) {
    return <Navigate to="/cart" replace />
  }

  function field(name: keyof CustomerInfo) {
    return {
      value: form[name],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm((f) => ({ ...f, [name]: e.target.value })),
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const orderLines: OrderLine[] = lines.map((l) => ({
      productId: l.productId,
      name: productById[l.productId].name,
      price: l.unitPrice,
      qty: l.qty,
    }))

    dispatch(updateProfile(form))
    const action = dispatch(
      placeOrder({
        lines: orderLines,
        customer: form,
        paymentMethod: payment,
        subtotal,
        shipping,
        total,
      }),
    )
    dispatch(clearCart())
    navigate(`/order-success/${action.payload.id}`)
  }

  const inputClass =
    'w-full rounded-xl border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm outline-none focus:border-amber-500'

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-ink-900">{t('checkout.title')}</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Customer info */}
          <section className="rounded-card bg-surface p-6 shadow-card">
            <h2 className="mb-4 font-bold text-ink-900">{t('checkout.customerInfo')}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-ink-700 sm:col-span-2">
                {t('checkout.fullName')}
                <input required className={`mt-1 ${inputClass}`} {...field('fullName')} />
              </label>
              <label className="text-sm font-medium text-ink-700">
                {t('checkout.email')}
                <input required type="email" className={`mt-1 ${inputClass}`} {...field('email')} />
              </label>
              <label className="text-sm font-medium text-ink-700">
                {t('checkout.phone')}
                <input required className={`mt-1 ${inputClass}`} {...field('phone')} />
              </label>
            </div>
          </section>

          {/* Shipping */}
          <section className="rounded-card bg-surface p-6 shadow-card">
            <h2 className="mb-4 font-bold text-ink-900">{t('checkout.shipping')}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-ink-700 sm:col-span-2">
                {t('checkout.address')}
                <input required className={`mt-1 ${inputClass}`} {...field('address')} />
              </label>
              <label className="text-sm font-medium text-ink-700">
                {t('checkout.city')}
                <input required className={`mt-1 ${inputClass}`} {...field('city')} />
              </label>
              <label className="text-sm font-medium text-ink-700">
                {t('checkout.postalCode')}
                <input required className={`mt-1 ${inputClass}`} {...field('postalCode')} />
              </label>
              <label className="text-sm font-medium text-ink-700 sm:col-span-2">
                {t('checkout.country')}
                <input required className={`mt-1 ${inputClass}`} {...field('country')} />
              </label>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-card bg-surface p-6 shadow-card">
            <h2 className="mb-4 font-bold text-ink-900">{t('checkout.payment')}</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentMethods.map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-colors ${
                    payment === m
                      ? 'border-brick-500 bg-brick-500/5 text-ink-900'
                      : 'border-cream-200 text-ink-700 hover:border-cream-200'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m}
                    checked={payment === m}
                    onChange={() => setPayment(m)}
                    className="accent-brick-500"
                  />
                  {t(`checkout.${m}`)}
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-card bg-surface p-6 shadow-card lg:sticky lg:top-20">
          <h2 className="text-lg font-bold text-ink-900">{t('checkout.orderSummary')}</h2>
          <ul className="mt-4 space-y-3">
            {lines.map((l) => (
              <li key={l.productId} className="flex justify-between gap-2 text-sm">
                <span className="text-ink-700/80">
                  {loc(productById[l.productId].name)} × {l.qty}
                </span>
                <span className="font-semibold text-ink-900">{fmt(l.lineTotal)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 border-t border-cream-200 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-700/70">{t('common.subtotal')}</dt>
              <dd className="font-semibold text-ink-900">{fmt(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-700/70">{t('common.shipping')}</dt>
              <dd className="font-semibold text-ink-900">
                {shipping === 0 ? t('common.free') : fmt(shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-cream-200 pt-3 text-base">
              <dt className="font-bold text-ink-900">{t('common.total')}</dt>
              <dd className="font-extrabold text-ink-900">{fmt(total)}</dd>
            </div>
          </dl>
          <Button type="submit" size="lg" variant="accent" className="mt-6 w-full">
            {t('checkout.placeOrder')}
          </Button>
          <Link
            to="/cart"
            className="mt-3 block text-center text-sm font-semibold text-ink-700/70 hover:text-ink-900"
          >
            {t('cart.title')}
          </Link>
        </aside>
      </form>
    </div>
  )
}
