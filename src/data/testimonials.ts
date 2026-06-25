import type { Testimonial } from '@/types'

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    author: { en: 'Jasmine W.', fa: 'یاسمین و.' },
    role: { en: 'Game night host', fa: 'میزبان شب بازی' },
    quote: {
      en: 'Every order arrives fast and perfectly packaged. My shelf has never looked better.',
      fa: 'هر سفارش سریع و با بسته‌بندی عالی می‌رسد. قفسه‌ام هیچ‌وقت بهتر از این نبوده.',
    },
    rating: 5,
  },
  {
    id: 't2',
    author: { en: 'Omid S.', fa: 'امید ص.' },
    role: { en: 'Dad of two', fa: 'پدر دو فرزند' },
    quote: {
      en: 'The family games section is gold. The kids ask for game night every weekend now.',
      fa: 'بخش بازی‌های خانوادگی فوق‌العاده است. حالا بچه‌ها هر آخر هفته شب بازی می‌خواهند.',
    },
    rating: 5,
  },
  {
    id: 't3',
    author: { en: 'Lena H.', fa: 'لِنا ه.' },
    role: { en: 'Strategy enthusiast', fa: 'علاقه‌مند استراتژی' },
    quote: {
      en: 'Great curation and honest recommendations. I trust their picks completely.',
      fa: 'انتخاب عالی و پیشنهادهای صادقانه. کاملاً به انتخاب‌هایشان اعتماد دارم.',
    },
    rating: 4,
  },
]
