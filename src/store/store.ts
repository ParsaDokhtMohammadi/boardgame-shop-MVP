import { configureStore } from '@reduxjs/toolkit'
import cartReducer, { CART_STORAGE_KEY } from '@/features/cart/cartSlice'
import ordersReducer, { ORDERS_STORAGE_KEY } from '@/features/orders/ordersSlice'
import userReducer, { USER_STORAGE_KEY } from '@/features/user/userSlice'
import recentlyViewedReducer, {
  RECENTLY_VIEWED_STORAGE_KEY,
} from '@/features/recentlyViewed/recentlyViewedSlice'
import { saveState } from '@/utils/storage'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    orders: ordersReducer,
    user: userReducer,
    recentlyViewed: recentlyViewedReducer,
  },
})

// Persist the relevant slices to localStorage whenever they change.
store.subscribe(() => {
  const state = store.getState()
  saveState(CART_STORAGE_KEY, state.cart.items)
  saveState(ORDERS_STORAGE_KEY, state.orders.items)
  saveState(USER_STORAGE_KEY, state.user)
  saveState(RECENTLY_VIEWED_STORAGE_KEY, state.recentlyViewed.ids)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
