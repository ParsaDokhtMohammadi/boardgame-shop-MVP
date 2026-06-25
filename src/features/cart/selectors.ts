import type { RootState } from '@/store/store'
import { productById } from '@/data/products'
import { discountedPrice } from '@/utils/price'

export const FREE_SHIPPING_THRESHOLD = 75
export const SHIPPING_FEE = 6.99

export interface CartLineView {
  productId: string
  qty: number
  unitPrice: number
  lineTotal: number
}

export const selectCartItems = (state: RootState) => state.cart.items

export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.qty, 0)

export const selectCartLines = (state: RootState): CartLineView[] =>
  state.cart.items
    .filter((i) => productById[i.productId])
    .map((i) => {
      const unitPrice = discountedPrice(productById[i.productId])
      return {
        productId: i.productId,
        qty: i.qty,
        unitPrice,
        lineTotal: unitPrice * i.qty,
      }
    })

export const selectCartSubtotal = (state: RootState) =>
  selectCartLines(state).reduce((sum, l) => sum + l.lineTotal, 0)

export const selectCartShipping = (state: RootState) => {
  const subtotal = selectCartSubtotal(state)
  if (subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return SHIPPING_FEE
}

export const selectCartTotal = (state: RootState) =>
  selectCartSubtotal(state) + selectCartShipping(state)
