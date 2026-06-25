import { MinusIcon, PlusIcon } from './icons'
import { cn } from '@/utils/cn'

interface QuantityStepperProps {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantityStepperProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-cream-200 bg-surface',
        className,
      )}
    >
      <button
        type="button"
        aria-label="decrease"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid size-9 place-items-center rounded-full text-ink-700 transition-colors hover:bg-cream-100 disabled:opacity-40 cursor-pointer"
      >
        <MinusIcon width={16} height={16} />
      </button>
      <span className="w-8 text-center text-sm font-bold tabular-nums">{value}</span>
      <button
        type="button"
        aria-label="increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid size-9 place-items-center rounded-full text-ink-700 transition-colors hover:bg-cream-100 disabled:opacity-40 cursor-pointer"
      >
        <PlusIcon width={16} height={16} />
      </button>
    </div>
  )
}
