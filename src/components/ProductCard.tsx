import { memo, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Product } from '@/types'
import { useLocale } from '@/hooks/useLocale'
import { useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/features/cart/cartSlice'
import { Badge } from './Badge'
import { Rating } from './Rating'
import { PriceTag } from './PriceTag'
import { CartIcon, CheckIcon } from './icons'

function ProductCardBase({ product }: { product: Product }) {
  const { t } = useTranslation()
  const { loc } = useLocale()
  const dispatch = useAppDispatch()
  const [added, setAdded] = useState(false)
  const outOfStock = product.stock <= 0

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault()
    if (outOfStock) return
    dispatch(addToCart({ productId: product.id }))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group h-full"
    >
      <Link
        to={`/products/${product.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-300 hover:shadow-lift"
      >
        <div className="relative aspect-square overflow-hidden bg-cream-100">
          <img
            src={product.images[0]}
            alt={loc(product.name)}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
            {product.discountPercent > 0 ? (
              <Badge tone="discount">
                {t('common.off', { percent: product.discountPercent })}
              </Badge>
            ) : (
              <span />
            )}
            {outOfStock && <Badge tone="out">{t('common.outOfStock')}</Badge>}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <Rating value={product.rating} size="sm" />
          <h3 className="mt-1.5 line-clamp-1 font-bold text-ink-900">{loc(product.name)}</h3>
          <p className="mt-1 text-xs text-ink-700/60">
            {t('common.players', { min: product.playersMin, max: product.playersMax })} ·{' '}
            {t('common.minutes', { count: product.playtimeMin })}
          </p>

          <div className="mt-auto flex items-center justify-between gap-2 pt-4">
            <PriceTag product={product} />
            <button
              type="button"
              onClick={handleAdd}
              disabled={outOfStock}
              aria-label={t('common.addToCart')}
              className="grid size-10 shrink-0 place-items-center rounded-full bg-ink-900 text-cream-50 transition-colors hover:bg-brick-500 disabled:opacity-40 disabled:hover:bg-ink-900 cursor-pointer"
            >
              {added ? <CheckIcon width={18} height={18} /> : <CartIcon width={18} height={18} />}
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export const ProductCard = memo(ProductCardBase)
