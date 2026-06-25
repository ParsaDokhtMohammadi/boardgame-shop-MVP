import type { Review } from '@/types'

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: 'catan-settlers',
    author: 'Alex M.',
    rating: 5,
    comment: {
      en: 'A staple of our game nights. The trading never gets old!',
      fa: 'پایه ثابت شب‌های بازی ما. معامله‌هایش هیچ‌وقت تکراری نمی‌شود!',
    },
    date: '2026-02-10',
  },
  {
    id: 'r2',
    productId: 'catan-settlers',
    author: 'Sara K.',
    rating: 4,
    comment: {
      en: 'Great fun, though setup takes a moment. Worth it.',
      fa: 'بسیار سرگرم‌کننده، هرچند چیدمانش کمی زمان می‌برد. ارزشش را دارد.',
    },
    date: '2026-01-22',
  },
  {
    id: 'r3',
    productId: 'pandemic',
    author: 'Daniel R.',
    rating: 5,
    comment: {
      en: 'The best cooperative experience for new and veteran players alike.',
      fa: 'بهترین تجربه همیارانه برای بازیکنان تازه‌کار و حرفه‌ای.',
    },
    date: '2026-03-01',
  },
  {
    id: 'r4',
    productId: 'wingspan',
    author: 'Mina T.',
    rating: 5,
    comment: {
      en: 'Gorgeous components and so relaxing to play. Highly recommend.',
      fa: 'اجزای بسیار زیبا و آرامش‌بخش برای بازی. به‌شدت پیشنهاد می‌شود.',
    },
    date: '2026-02-18',
  },
  {
    id: 'r5',
    productId: 'azul',
    author: 'Reza P.',
    rating: 4,
    comment: {
      en: 'Simple rules, deep decisions. The tiles feel premium.',
      fa: 'قوانین ساده، تصمیم‌های عمیق. کاشی‌ها حس باکیفیتی دارند.',
    },
    date: '2026-01-09',
  },
  {
    id: 'r6',
    productId: 'gloomhaven',
    author: 'Chris L.',
    rating: 5,
    comment: {
      en: 'A massive box with hundreds of hours of adventure. Incredible value.',
      fa: 'جعبه‌ای عظیم با صدها ساعت ماجراجویی. ارزش فوق‌العاده.',
    },
    date: '2026-03-12',
  },
]

export function reviewsForProduct(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId)
}
