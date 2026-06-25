import type { Category } from '@/types'

export const categories: Category[] = [
  {
    id: 'strategy',
    name: { en: 'Strategy Games', fa: 'بازی‌های استراتژیک' },
    icon: '♟️',
  },
  {
    id: 'family',
    name: { en: 'Family Games', fa: 'بازی‌های خانوادگی' },
    icon: '🎲',
  },
  {
    id: 'party',
    name: { en: 'Party Games', fa: 'بازی‌های مهمانی' },
    icon: '🎉',
  },
  {
    id: 'card',
    name: { en: 'Card Games', fa: 'بازی‌های کارتی' },
    icon: '🃏',
  },
  {
    id: 'rpg',
    name: { en: 'RPG Games', fa: 'بازی‌های نقش‌آفرینی' },
    icon: '🐉',
  },
]

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<Category['id'], Category>
