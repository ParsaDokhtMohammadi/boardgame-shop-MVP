import { useRef, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from './icons'
import { useLocale } from '@/hooks/useLocale'

interface CarouselProps {
  children: ReactNode
  /** Width classes applied to each item wrapper for responsive sizing. */
  itemClassName?: string
}

export function Carousel({
  children,
  itemClassName = 'w-[70%] sm:w-[45%] md:w-[31%] lg:w-[23%]',
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { isRtl } = useLocale()

  function scrollByDir(dir: 'prev' | 'next') {
    const track = trackRef.current
    if (!track) return
    const amount = track.clientWidth * 0.8
    const sign = dir === 'next' ? 1 : -1
    // RTL scrollLeft runs negative; the browser handles direction, so just flip.
    track.scrollBy({ left: sign * amount * (isRtl ? -1 : 1), behavior: 'smooth' })
  }

  const Prev = isRtl ? ChevronRight : ChevronLeft
  const Next = isRtl ? ChevronLeft : ChevronRight

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2"
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className={`shrink-0 snap-start ${itemClassName}`}>
                {child}
              </div>
            ))
          : children}
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          aria-label="previous"
          onClick={() => scrollByDir('prev')}
          className="grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-700 transition-colors hover:bg-ink-900 hover:text-cream-50 cursor-pointer"
        >
          <Prev width={18} height={18} />
        </button>
        <button
          type="button"
          aria-label="next"
          onClick={() => scrollByDir('next')}
          className="grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-700 transition-colors hover:bg-ink-900 hover:text-cream-50 cursor-pointer"
        >
          <Next width={18} height={18} />
        </button>
      </div>
    </div>
  )
}
