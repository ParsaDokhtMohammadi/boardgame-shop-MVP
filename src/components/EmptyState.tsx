import type { ReactNode } from 'react'

export function EmptyState({
  emoji = '🎲',
  title,
  hint,
  action,
}: {
  emoji?: string
  title: string
  hint?: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card bg-surface px-6 py-16 text-center shadow-card">
      <div className="text-5xl">{emoji}</div>
      <h3 className="mt-4 text-xl font-bold text-ink-900">{title}</h3>
      {hint && <p className="mt-2 max-w-sm text-ink-700/70">{hint}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
