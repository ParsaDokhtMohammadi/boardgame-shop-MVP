import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { removeFromCart, setQty } from '@/features/cart/cartSlice'
import {
  selectCartLines,
  selectCartShipping,
  selectCartSubtotal,
  selectCartTotal,
} from '@/features/cart/selectors'
import { productById } from '@/data/products'
import { useLocale } from '@/hooks/useLocale'
import { formatPrice } from '@/utils/price'
import { Button } from '@/components/Button'
import { QuantityStepper } from '@/components/QuantityStepper'
import { EmptyState } from '@/components/EmptyState'
import { TrashIcon } from '@/components/icons'

export default function CartPage() {
  const { t } = useTranslation()
  const { loc, isRtl } = useLocale()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const lines = useAppSelector(selectCartLines)
  const subtotal = useAppSelector(selectCartSubtotal)
  const shipping = useAppSelector(selectCartShipping)
  const total = useAppSelector(selectCartTotal)
  const symbol = t('common.currency')
  const fmt = (v: number) => formatPrice(v, symbol, isRtl)

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          emoji="🛒"
          title={t('cart.empty')}
          hint={t('cart.emptyHint')}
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
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-ink-900">{t('cart.title')}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {lines.map((line) => {
            const product = productById[line.productId]
            return (
              <div
                key={line.productId}
                className="flex gap-4 rounded-card bg-surface p-4 shadow-card"
              >
                <Link to={`/products/${product.slug}`} className="shrink-0">
                  <img
                    src={product.images[0]}
                    alt={loc(product.name)}
                    className="size-24 rounded-xl object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/products/${product.slug}`}
                      className="font-bold text-ink-900 hover:text-brick-500"
                    >
                      {loc(product.name)}
                    </Link>
                    <button
                      type="button"
                      aria-label={t('common.remove')}
                      onClick={() => dispatch(removeFromCart(line.productId))}
                      className="text-ink-700/50 transition-colors hover:text-brick-500 cursor-pointer"
                    >
                      <TrashIcon width={18} height={18} />
                    </button>
                  </div>
                  <div className="text-sm text-ink-700/60">{fmt(line.unitPrice)}</div>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <QuantityStepper
                      value={line.qty}
                      max={Math.max(1, product.stock)}
                      onChange={(qty) => dispatch(setQty({ productId: line.productId, qty }))}
                    />
                    <span className="font-extrabold text-ink-900">{fmt(line.lineTotal)}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-card bg-surface p-6 shadow-card lg:sticky lg:top-20">
          <h2 className="text-lg font-bold text-ink-900">{t('cart.summary')}</h2>

          <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex gap-2">
            <input
              placeholder={t('cart.promoPlaceholder')}
              className="w-full rounded-full border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            />
            <Button type="submit" variant="outline" size="sm">
              {t('cart.applyPromo')}
            </Button>
          </form>

          <dl className="mt-5 space-y-3 text-sm">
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

          <Button className="mt-6 w-full" size="lg" onClick={() => navigate('/checkout')}>
            {t('cart.checkout')}
          </Button>
          <Link
            to="/products"
            className="mt-3 block text-center text-sm font-semibold text-ink-700/70 hover:text-ink-900"
          >
            {t('common.continueShopping')}
          </Link>
        </aside>
      </div>
    </div>
  )
}
