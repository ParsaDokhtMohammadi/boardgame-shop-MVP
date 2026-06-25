import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'accent' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary: 'bg-amber-500 text-ink-900 hover:bg-amber-600 shadow-card',
  accent: 'bg-brick-500 text-cream-50 hover:bg-brick-600 shadow-card',
  outline: 'border-2 border-ink-800 text-ink-800 hover:bg-ink-800 hover:text-cream-50',
  ghost: 'text-ink-700 hover:bg-cream-100',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold cursor-pointer',
        'transition-[transform,background-color,color] duration-200 ease-out',
        'hover:scale-[1.03] active:scale-[0.97]',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
