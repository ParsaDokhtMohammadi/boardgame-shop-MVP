import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'discount' | 'stock' | 'out' | 'neutral'

const tones: Record<Tone, string> = {
  discount: 'bg-brick-500 text-cream-50',
  stock: 'bg-amber-500/15 text-amber-600',
  out: 'bg-ink-800/10 text-ink-700',
  neutral: 'bg-cream-100 text-ink-700',
}

export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: Tone
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
