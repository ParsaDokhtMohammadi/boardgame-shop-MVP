import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CartItem } from '@/types'
import { loadState } from '@/utils/storage'

export const CART_STORAGE_KEY = 'bg_cart'

interface CartState {
  items: CartItem[]
}

const initialState: CartState = {
  items: loadState<CartItem[]>(CART_STORAGE_KEY, []),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ productId: string; qty?: number }>) {
      const { productId, qty = 1 } = action.payload
      const existing = state.items.find((i) => i.productId === productId)
      if (existing) {
        existing.qty += qty
      } else {
        state.items.push({ productId, qty })
      }
    },
    setQty(state, action: PayloadAction<{ productId: string; qty: number }>) {
      const item = state.items.find((i) => i.productId === action.payload.productId)
      if (!item) return
      item.qty = Math.max(1, action.payload.qty)
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.productId !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, setQty, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
