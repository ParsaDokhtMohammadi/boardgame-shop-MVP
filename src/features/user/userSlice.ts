import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CustomerInfo } from '@/types'
import { loadState } from '@/utils/storage'

export const USER_STORAGE_KEY = 'bg_user'

export type Profile = CustomerInfo

const emptyProfile: Profile = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
}

const initialState: Profile = loadState<Profile>(USER_STORAGE_KEY, emptyProfile)

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile(state, action: PayloadAction<Partial<Profile>>) {
      return { ...state, ...action.payload }
    },
  },
})

export const { updateProfile } = userSlice.actions
export default userSlice.reducer
