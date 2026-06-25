import { StarIcon } from './icons'
import { cn } from '@/utils/cn'

interface RatingProps {
  value: number
  count?: number
  size?: 'sm' | 'md'
  className?: string
}

export function Rating({ value, count, size = 'sm', className }: RatingProps) {
  const px = size === 'sm' ? 14 : 18
  const full = Math.round(value)
  return (
    <div className={cn('inline-flex items-center gap-1', className)}>
      <div className="inline-flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon
            key={i}
            width={px}
            height={px}
            className={i < full ? 'text-amber-500' : 'text-cream-200'}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-ink-700">{value.toFixed(1)}</span>
      {count != null && <span className="text-xs text-ink-700/60">({count})</span>}
    </div>
  )
}
