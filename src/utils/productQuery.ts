import type { CategoryId, Product } from '@/types'
import { discountedPrice } from './price'

export type SortKey = 'newest' | 'priceAsc' | 'priceDesc' | 'rating' | 'bestSelling'

export interface ProductFilters {
  search: string
  category: CategoryId | 'all'
  maxPrice: number | null
  minRating: number
  inStockOnly: boolean
  discountedOnly: boolean
}

export const defaultFilters: ProductFilters = {
  search: '',
  category: 'all',
  maxPrice: null,
  minRating: 0,
  inStockOnly: false,
  discountedOnly: false,
}

/** Highest base price across the catalogue — handy for a price slider bound. */
export function maxCatalogPrice(products: Product[]): number {
  return Math.ceil(products.reduce((max, p) => Math.max(max, p.price), 0))
}

function matchesSearch(product: Product, term: string): boolean {
  if (!term.trim()) return true
  const q = term.trim().toLowerCase()
  return (
    product.name.en.toLowerCase().includes(q) ||
    product.name.fa.includes(term.trim())
  )
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  return products.filter((p) => {
    if (!matchesSearch(p, filters.search)) return false
    if (filters.category !== 'all' && p.category !== filters.category) return false
    if (filters.maxPrice != null && discountedPrice(p) > filters.maxPrice) return false
    if (filters.minRating > 0 && p.rating < filters.minRating) return false
    if (filters.inStockOnly && p.stock <= 0) return false
    if (filters.discountedOnly && p.discountPercent <= 0) return false
    return true
  })
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  const copy = [...products]
  switch (sort) {
    case 'priceAsc':
      return copy.sort((a, b) => discountedPrice(a) - discountedPrice(b))
    case 'priceDesc':
      return copy.sort((a, b) => discountedPrice(b) - discountedPrice(a))
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating)
    case 'bestSelling':
      return copy.sort((a, b) => b.salesCount - a.salesCount)
    case 'newest':
    default:
      return copy.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }
}

export function paginate<T>(items: T[], page: number, perPage: number): T[] {
  const start = (page - 1) * perPage
  return items.slice(start, start + perPage)
}

export function pageCount(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage))
}
