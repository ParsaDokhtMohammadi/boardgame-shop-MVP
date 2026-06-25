import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import type { CustomerInfo, Order, OrderLine, PaymentMethod } from '@/types'
import { loadState } from '@/utils/storage'

export const ORDERS_STORAGE_KEY = 'bg_orders'

interface OrdersState {
  items: Order[]
}

const initialState: OrdersState = {
  items: loadState<Order[]>(ORDERS_STORAGE_KEY, []),
}

export interface PlaceOrderPayload {
  lines: OrderLine[]
  customer: CustomerInfo
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  total: number
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    placeOrder: {
      reducer(state, action: PayloadAction<Order>) {
        state.items.unshift(action.payload)
      },
      prepare(payload: PlaceOrderPayload) {
        const order: Order = {
          id: `ORD-${nanoid(6).toUpperCase()}`,
          date: new Date().toISOString(),
          status: 'processing',
          ...payload,
        }
        return { payload: order }
      },
    },
  },
})

export const { placeOrder } = ordersSlice.actions
export default ordersSlice.reducer
