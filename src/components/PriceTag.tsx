import { useTranslation } from 'react-i18next'
import type { Product } from '@/types'
import { discountedPrice, formatPrice } from '@/utils/price'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/utils/cn'

interface PriceTagProps {
  product: Pick<Product, 'price' | 'discountPercent'>
  size?: 'sm' | 'lg'
  className?: string
}

export function PriceTag({ product, size = 'sm', className }: PriceTagProps) {
  const { t } = useTranslation()
  const { isRtl } = useLocale()
  const symbol = t('common.currency')
  const hasDiscount = product.discountPercent > 0
  const final = discountedPrice(product)

  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span
        className={cn(
          'font-extrabold text-ink-900',
          size === 'lg' ? 'text-3xl' : 'text-lg',
        )}
      >
        {formatPrice(final, symbol, isRtl)}
      </span>
      {hasDiscount && (
        <span
          className={cn(
            'text-ink-700/50 line-through',
            size === 'lg' ? 'text-lg' : 'text-sm',
          )}
        >
          {formatPrice(product.price, symbol, isRtl)}
        </span>
      )}
    </div>
  )
}
