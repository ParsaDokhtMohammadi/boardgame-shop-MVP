import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  action?: { label: string; to: string }
  align?: 'start' | 'center'
  className?: string
  children?: ReactNode
}

export function SectionHeading({
  title,
  subtitle,
  action,
  align = 'start',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-6 flex flex-wrap items-end gap-3',
        align === 'center' ? 'flex-col items-center text-center' : 'justify-between',
        className,
      )}
    >
      <div>
        <h2 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-ink-700/70">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="text-sm font-semibold text-brick-500 transition-colors hover:text-brick-700"
        >
          {action.label}
        </Link>
      )}
    </div>
  )
}
