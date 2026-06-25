import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { loadState } from '@/utils/storage'

export const RECENTLY_VIEWED_STORAGE_KEY = 'bg_recently_viewed'
const MAX_ITEMS = 8

interface RecentlyViewedState {
  ids: string[]
}

const initialState: RecentlyViewedState = {
  ids: loadState<string[]>(RECENTLY_VIEWED_STORAGE_KEY, []),
}

const recentlyViewedSlice = createSlice({
  name: 'recentlyViewed',
  initialState,
  reducers: {
    addRecentlyViewed(state, action: PayloadAction<string>) {
      const id = action.payload
      state.ids = [id, ...state.ids.filter((existing) => existing !== id)].slice(0, MAX_ITEMS)
    },
  },
})

export const { addRecentlyViewed } = recentlyViewedSlice.actions
export default recentlyViewedSlice.reducer
