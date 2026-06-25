import { ChevronLeft, ChevronRight } from './icons'
import { useLocale } from '@/hooks/useLocale'
import { cn } from '@/utils/cn'

interface PaginationProps {
  page: number
  pageCount: number
  onChange: (page: number) => void
}

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const { isRtl } = useLocale()
  if (pageCount <= 1) return null

  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)
  // In RTL the visual "previous" arrow should still mean lower page numbers.
  const Prev = isRtl ? ChevronRight : ChevronLeft
  const Next = isRtl ? ChevronLeft : ChevronRight

  return (
    <nav className="mt-10 flex items-center justify-center gap-2">
      <button
        type="button"
        aria-label="previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-700 transition-colors hover:bg-cream-100 disabled:opacity-40 cursor-pointer"
      >
        <Prev width={18} height={18} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onChange(p)}
          className={cn(
            'size-10 rounded-full text-sm font-bold transition-colors cursor-pointer',
            p === page
              ? 'bg-ink-900 text-cream-50'
              : 'border border-cream-200 bg-surface text-ink-700 hover:bg-cream-100',
          )}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        aria-label="next page"
        disabled={page >= pageCount}
        onClick={() => onChange(page + 1)}
        className="grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-700 transition-colors hover:bg-cream-100 disabled:opacity-40 cursor-pointer"
      >
        <Next width={18} height={18} />
      </button>
    </nav>
  )
}
