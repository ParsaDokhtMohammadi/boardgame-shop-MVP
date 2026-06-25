/** Bilingual string — keyed by supported language. */
export interface Localized {
  en: string
  fa: string
}

export type CategoryId =
  | 'strategy'
  | 'family'
  | 'party'
  | 'card'
  | 'rpg'

export interface Category {
  id: CategoryId
  name: Localized
  /** Tailwind/emoji glyph used in the category card. */
  icon: string
}

export interface Product {
  id: string
  slug: string
  name: Localized
  description: Localized
  /** Base price before any discount. */
  price: number
  /** 0–100; 0 means no discount. */
  discountPercent: number
  stock: number
  images: string[]
  category: CategoryId
  ageMin: number
  playersMin: number
  playersMax: number
  playtimeMin: number
  /** 0–5, one decimal. */
  rating: number
  salesCount: number
  isFeatured: boolean
  /** ISO date string. */
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  comment: Localized
  date: string
}

export interface Testimonial {
  id: string
  author: Localized
  role: Localized
  quote: Localized
  rating: number
}

export interface CartItem {
  productId: string
  qty: number
}

export interface CustomerInfo {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
}

export type PaymentMethod = 'card' | 'paypal' | 'cod'

export type OrderStatus = 'processing' | 'shipped' | 'delivered'

export interface OrderLine {
  productId: string
  name: Localized
  price: number
  qty: number
}

export interface Order {
  id: string
  date: string
  status: OrderStatus
  lines: OrderLine[]
  customer: CustomerInfo
  paymentMethod: PaymentMethod
  subtotal: number
  shipping: number
  total: number
}
