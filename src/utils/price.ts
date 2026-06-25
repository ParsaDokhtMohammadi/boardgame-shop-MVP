import type { Product } from '@/types'

/** Final price after applying the product's discount. */
export function discountedPrice(product: Pick<Product, 'price' | 'discountPercent'>): number {
  if (!product.discountPercent) return product.price
  return product.price * (1 - product.discountPercent / 100)
}

/** Format a number as a localized currency string. */
export function formatPrice(value: number, currencySymbol = '$', rtl = false): string {
  const amount = value.toFixed(2)
  return rtl ? `${amount} ${currencySymbol}` : `${currencySymbol}${amount}`
}
