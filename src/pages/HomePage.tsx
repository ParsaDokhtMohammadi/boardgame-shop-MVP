import { useMemo } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { testimonials } from '@/data/testimonials'
import { useLocale } from '@/hooks/useLocale'
import { useAppSelector } from '@/store/hooks'
import { productById } from '@/data/products'
import { Button } from '@/components/Button'
import { ProductCard } from '@/components/ProductCard'
import { Carousel } from '@/components/Carousel'
import { SectionHeading } from '@/components/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { Rating } from '@/components/Rating'
import {
  BadgeCheckIcon,
  HeadsetIcon,
  ShieldIcon,
  TruckIcon,
} from '@/components/icons'

function Hero() {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden bg-amber-500">
      <div className="absolute -end-16 -top-16 size-72 rounded-full bg-amber-400/60 blur-2xl" />
      <div className="absolute -bottom-24 start-1/4 size-72 rounded-full bg-brick-500/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
        <Reveal>
          <p className="font-bold uppercase tracking-widest text-brick-600">
            {t('home.heroEyebrow')}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-ink-900 sm:text-5xl lg:text-6xl">
            {t('home.heroTitle')}
          </h1>
          <p className="mt-5 max-w-md text-lg text-ink-800/80">{t('home.heroSubtitle')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products">
              <Button size="lg" variant="accent">
                {t('home.heroCta')}
              </Button>
            </Link>
            <Link to="/products?sort=bestSelling">
              <Button size="lg" variant="outline">
                {t('home.heroCtaSecondary')}
              </Button>
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="relative hidden md:block">
          <div className="grid grid-cols-2 gap-4">
            {products.slice(0, 4).map((p, i) => (
              <img
                key={p.id}
                src={p.images[0]}
                alt={p.name.en}
                className={`rounded-card shadow-lift ${i % 2 === 0 ? 'translate-y-4' : ''}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhyUs() {
  const { t } = useTranslation()
  const items = [
    { icon: TruckIcon, title: 'home.why.deliveryTitle', text: 'home.why.deliveryText' },
    { icon: ShieldIcon, title: 'home.why.paymentTitle', text: 'home.why.paymentText' },
    { icon: BadgeCheckIcon, title: 'home.why.authenticTitle', text: 'home.why.authenticText' },
    { icon: HeadsetIcon, title: 'home.why.supportTitle', text: 'home.why.supportText' },
  ]
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading title={t('home.whyTitle')} subtitle={t('home.whySubtitle')} align="center" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <div className="h-full rounded-card bg-surface p-6 text-center shadow-card transition-shadow hover:shadow-lift">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-amber-500/15 text-amber-600">
                <item.icon width={26} height={26} />
              </div>
              <h3 className="mt-4 font-bold text-ink-900">{t(item.title)}</h3>
              <p className="mt-2 text-sm text-ink-700/70">{t(item.text)}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Categories() {
  const { t } = useTranslation()
  const { loc } = useLocale()
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading
        title={t('home.categoriesTitle')}
        subtitle={t('home.categoriesSubtitle')}
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 0.06}>
            <Link
              to={`/products?category=${cat.id}`}
              className="group flex h-full flex-col items-center justify-center rounded-card bg-surface p-6 text-center shadow-card transition-transform hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="text-4xl transition-transform group-hover:scale-110">
                {cat.icon}
              </span>
              <span className="mt-3 font-bold text-ink-900">{loc(cat.name)}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const { t } = useTranslation()
  const { loc } = useLocale()
  return (
    <section className="bg-cream-100 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          title={t('home.reviewsTitle')}
          subtitle={t('home.reviewsSubtitle')}
          align="center"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-card bg-surface p-7 shadow-card">
                <Rating value={item.rating} />
                <blockquote className="mt-4 flex-1 text-ink-800">"{loc(item.quote)}"</blockquote>
                <figcaption className="mt-5">
                  <div className="font-bold text-ink-900">{loc(item.author)}</div>
                  <div className="text-sm text-ink-700/60">{loc(item.role)}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const { t } = useTranslation()
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="overflow-hidden rounded-card bg-ink-900 px-6 py-12 text-center text-cream-50 sm:px-12">
        <h2 className="text-2xl font-extrabold sm:text-3xl">{t('home.newsletterTitle')}</h2>
        <p className="mx-auto mt-2 max-w-md text-cream-100/70">{t('home.newsletterSubtitle')}</p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder={t('home.newsletterPlaceholder')}
            className="w-full rounded-full border border-cream-100/20 bg-cream-50/10 px-5 py-3 text-cream-50 outline-none placeholder:text-cream-100/40 focus:border-amber-400"
          />
          <Button type="submit" size="lg">
            {t('home.newsletterCta')}
          </Button>
        </form>
      </div>
    </section>
  )
}

function RecentlyViewed() {
  const { t } = useTranslation()
  const ids = useAppSelector((s) => s.recentlyViewed.ids)
  const items = ids.map((id) => productById[id]).filter(Boolean)
  if (items.length === 0) return null
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <SectionHeading title={t('home.recentlyViewedTitle')} />
      <Carousel>
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Carousel>
    </section>
  )
}

export default function HomePage() {
  const { t } = useTranslation()

  const discounted = useMemo(
    () => products.filter((p) => p.discountPercent > 0).sort((a, b) => b.discountPercent - a.discountPercent),
    [],
  )
  const bestSelling = useMemo(
    () => [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 8),
    [],
  )

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionHeading
          title={t('home.discountedTitle')}
          subtitle={t('home.discountedSubtitle')}
          action={{ label: t('common.viewAll'), to: '/products?discounted=1' }}
        />
        <Carousel>
          {discounted.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </Carousel>
      </section>

      <Categories />

      <section className="bg-cream-100 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            title={t('home.bestSellingTitle')}
            subtitle={t('home.bestSellingSubtitle')}
            action={{ label: t('common.viewAll'), to: '/products?sort=bestSelling' }}
          />
          <Carousel>
            {bestSelling.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Carousel>
        </div>
      </section>

      <WhyUs />
      <Testimonials />
      <RecentlyViewed />
      <Newsletter />
    </>
  )
}
