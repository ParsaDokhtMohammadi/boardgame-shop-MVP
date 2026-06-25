import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { useLocale } from '@/hooks/useLocale'
import {
  defaultFilters,
  filterProducts,
  maxCatalogPrice,
  pageCount,
  paginate,
  sortProducts,
  type ProductFilters,
  type SortKey,
} from '@/utils/productQuery'
import { ProductCard } from '@/components/ProductCard'
import { Pagination } from '@/components/Pagination'
import { EmptyState } from '@/components/EmptyState'
import { Button } from '@/components/Button'
import type { CategoryId } from '@/types'

const PER_PAGE = 8
const PRICE_MAX = maxCatalogPrice(products)

const sortKeys: SortKey[] = ['newest', 'priceAsc', 'priceDesc', 'rating', 'bestSelling']
const ratingOptions = [0, 3, 4, 4.5]

export default function ProductsPage() {
  const { t } = useTranslation()
  const { loc } = useLocale()
  const [searchParams] = useSearchParams()

  // Seed state from URL params (set by navbar search / home links) once.
  const [filters, setFilters] = useState<ProductFilters>(() => ({
    ...defaultFilters,
    search: searchParams.get('q') ?? '',
    category: (searchParams.get('category') as CategoryId) ?? 'all',
    discountedOnly: searchParams.get('discounted') === '1',
  }))
  const [sort, setSort] = useState<SortKey>(
    (searchParams.get('sort') as SortKey) ?? 'newest',
  )
  const [page, setPage] = useState(1)

  const result = useMemo(() => {
    const filtered = filterProducts(products, filters)
    return sortProducts(filtered, sort)
  }, [filters, sort])

  const totalPages = pageCount(result.length, PER_PAGE)
  // Clamp in case the active page now exceeds the (smaller) result set.
  const safePage = Math.min(page, totalPages)
  const visible = paginate(result, safePage, PER_PAGE)

  // Any filter/sort change collapses the view back to the first page.
  function patch(next: Partial<ProductFilters>) {
    setFilters((f) => ({ ...f, ...next }))
    setPage(1)
  }

  function resetFilters() {
    setFilters(defaultFilters)
    setPage(1)
  }

  function changeSort(next: SortKey) {
    setSort(next)
    setPage(1)
  }

  const filtersActive =
    JSON.stringify({ ...filters, search: '' }) !==
      JSON.stringify({ ...defaultFilters, search: '' }) || filters.search !== ''

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-ink-900">{t('products.title')}</h1>
          <p className="mt-1 text-ink-700/70">
            {t('products.resultCount', { count: result.length })}
          </p>
        </div>
        <label className="flex items-center gap-2 rounded-full border border-cream-200 bg-surface px-4 py-2.5 text-sm">
          <span className="text-ink-700/60">{t('products.sortBy')}</span>
          <select
            value={sort}
            onChange={(e) => changeSort(e.target.value as SortKey)}
            className="bg-transparent font-semibold text-ink-900 outline-none cursor-pointer"
          >
            {sortKeys.map((k) => (
              <option key={k} value={k}>
                {t(`products.sort.${k}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside className="space-y-6 rounded-card bg-surface p-5 shadow-card lg:sticky lg:top-20 lg:h-fit">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-ink-900">{t('products.filters')}</h2>
            {filtersActive && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-brick-500 hover:text-brick-700 cursor-pointer"
              >
                {t('products.clearFilters')}
              </button>
            )}
          </div>

          <div>
            <input
              value={filters.search}
              onChange={(e) => patch({ search: e.target.value })}
              placeholder={t('products.searchPlaceholder')}
              className="w-full rounded-full border border-cream-200 bg-cream-50 px-4 py-2.5 text-sm outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-700">{t('products.category')}</h3>
            <select
              value={filters.category}
              onChange={(e) => patch({ category: e.target.value as ProductFilters['category'] })}
              className="w-full rounded-xl border border-cream-200 bg-cream-50 px-3 py-2.5 text-sm outline-none cursor-pointer"
            >
              <option value="all">{t('products.allCategories')}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {loc(c.name)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-700">
              {t('products.priceRange')}
            </h3>
            <input
              type="range"
              min={0}
              max={PRICE_MAX}
              value={filters.maxPrice ?? PRICE_MAX}
              onChange={(e) =>
                patch({
                  maxPrice: Number(e.target.value) >= PRICE_MAX ? null : Number(e.target.value),
                })
              }
              className="w-full accent-brick-500"
            />
            <div className="mt-1 text-sm font-semibold text-ink-700">
              {t('common.to')} {t('common.currency')}
              {(filters.maxPrice ?? PRICE_MAX).toFixed(0)}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-700">{t('products.minRating')}</h3>
            <div className="flex flex-wrap gap-2">
              {ratingOptions.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => patch({ minRating: r })}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    filters.minRating === r
                      ? 'bg-ink-900 text-cream-50'
                      : 'bg-cream-100 text-ink-700 hover:bg-cream-200'
                  }`}
                >
                  {r === 0 ? t('products.allCategories') : `${r}★+`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-ink-700">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) => patch({ inStockOnly: e.target.checked })}
                className="size-4 accent-brick-500"
              />
              {t('products.inStockOnly')}
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-ink-700">
              <input
                type="checkbox"
                checked={filters.discountedOnly}
                onChange={(e) => patch({ discountedOnly: e.target.checked })}
                className="size-4 accent-brick-500"
              />
              {t('products.discountedOnly')}
            </label>
          </div>
        </aside>

        {/* Grid */}
        <div>
          {visible.length === 0 ? (
            <EmptyState
              emoji="🔍"
              title={t('products.noResults')}
              hint={t('products.noResultsHint')}
              action={
                <Button variant="outline" onClick={resetFilters}>
                  {t('products.clearFilters')}
                </Button>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {visible.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              <Pagination page={safePage} pageCount={totalPages} onChange={setPage} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
