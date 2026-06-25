import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getProductBySlug, products } from '@/data/products'
import { categoryById } from '@/data/categories'
import { reviewsForProduct } from '@/data/reviews'
import { useLocale } from '@/hooks/useLocale'
import { useAppDispatch } from '@/store/hooks'
import { addToCart } from '@/features/cart/cartSlice'
import { addRecentlyViewed } from '@/features/recentlyViewed/recentlyViewedSlice'
import { Button } from '@/components/Button'
import { Badge } from '@/components/Badge'
import { Rating } from '@/components/Rating'
import { PriceTag } from '@/components/PriceTag'
import { QuantityStepper } from '@/components/QuantityStepper'
import { Carousel } from '@/components/Carousel'
import { ProductCard } from '@/components/ProductCard'
import { SectionHeading } from '@/components/SectionHeading'
import { EmptyState } from '@/components/EmptyState'
import { CartIcon, CheckIcon } from '@/components/icons'
import type { Product } from '@/types'

/** Inner view — keyed by product id so per-product UI state resets cleanly. */
function ProductDetailView({ product }: { product: Product }) {
  const { t } = useTranslation()
  const { loc } = useLocale()
  const dispatch = useAppDispatch()

  const [activeImage, setActiveImage] = useState(0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const category = categoryById[product.category]
  const reviews = reviewsForProduct(product.id)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 8)
  const outOfStock = product.stock <= 0

  function handleAdd() {
    if (outOfStock) return
    dispatch(addToCart({ productId: product.id, qty }))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  const details = [
    { label: t('product.category'), value: loc(category.name) },
    { label: t('product.ageLabel'), value: t('common.age', { age: product.ageMin }) },
    {
      label: t('product.playersLabel'),
      value: t('common.players', { min: product.playersMin, max: product.playersMax }),
    },
    {
      label: t('product.playtimeLabel'),
      value: t('common.minutes', { count: product.playtimeMin }),
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link to="/products" className="text-sm font-semibold text-brick-500 hover:text-brick-700">
        ← {t('product.backToProducts')}
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-card bg-cream-100 shadow-card">
            <img
              src={product.images[activeImage]}
              alt={loc(product.name)}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`size-20 overflow-hidden rounded-xl border-2 transition-colors cursor-pointer ${
                  i === activeImage ? 'border-brick-500' : 'border-transparent'
                }`}
              >
                <img src={img} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="neutral">{loc(category.name)}</Badge>
            {product.discountPercent > 0 && (
              <Badge tone="discount">
                {t('common.off', { percent: product.discountPercent })}
              </Badge>
            )}
            <Badge tone={outOfStock ? 'out' : 'stock'}>
              {outOfStock
                ? t('common.outOfStock')
                : product.stock <= 10
                  ? t('common.lowStock', { count: product.stock })
                  : t('common.inStock')}
            </Badge>
          </div>

          <h1 className="mt-4 text-3xl font-black text-ink-900 sm:text-4xl">
            {loc(product.name)}
          </h1>
          <div className="mt-3">
            <Rating value={product.rating} count={reviews.length} size="md" />
          </div>

          <div className="mt-5">
            <PriceTag product={product} size="lg" />
          </div>

          <p className="mt-5 leading-relaxed text-ink-800/80">{loc(product.description)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3">
            {details.map((d) => (
              <div key={d.label} className="rounded-xl bg-cream-100 px-4 py-3">
                <dt className="text-xs font-medium text-ink-700/60">{d.label}</dt>
                <dd className="mt-0.5 font-bold text-ink-900">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <QuantityStepper value={qty} onChange={setQty} max={Math.max(1, product.stock)} />
            <Button size="lg" variant="accent" onClick={handleAdd} disabled={outOfStock}>
              {added ? <CheckIcon width={18} height={18} /> : <CartIcon width={18} height={18} />}
              {added ? t('common.added') : t('common.addToCart')}
            </Button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16">
        <SectionHeading title={t('product.reviewsTitle')} />
        {reviews.length === 0 ? (
          <p className="text-ink-700/60">{t('product.noReviews')}</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-card bg-surface p-5 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-ink-900">{r.author}</span>
                  <Rating value={r.rating} />
                </div>
                <p className="mt-2 text-ink-800/80">{loc(r.comment)}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading title={t('product.relatedTitle')} />
          <Carousel>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Carousel>
        </section>
      )}
    </div>
  )
}

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const dispatch = useAppDispatch()
  const product = slug ? getProductBySlug(slug) : undefined

  // Track the visited product for the "recently viewed" rail.
  useEffect(() => {
    if (product) dispatch(addRecentlyViewed(product.id))
  }, [product, dispatch])

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <EmptyState
          emoji="🧩"
          title={t('products.noResults')}
          action={
            <Link to="/products">
              <Button>{t('product.backToProducts')}</Button>
            </Link>
          }
        />
      </div>
    )
  }

  return <ProductDetailView key={product.id} product={product} />
}
