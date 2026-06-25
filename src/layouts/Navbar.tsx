import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '@/store/hooks'
import { selectCartCount } from '@/features/cart/selectors'
import { LanguageSwitcher } from './LanguageSwitcher'
import { CartIcon, CloseIcon, MenuIcon, SearchIcon } from '@/components/icons'
import { cn } from '@/utils/cn'

const navItems = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/products', key: 'nav.products', end: false },
  { to: '/dashboard', key: 'nav.dashboard', end: false },
  { to: '/contact', key: 'nav.contact', end: false },
]

export function Navbar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const count = useAppSelector(selectCartCount)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    navigate(`/products?q=${encodeURIComponent(query.trim())}`)
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/70 bg-cream-50/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-ink-900">
          <span className="grid size-9 place-items-center rounded-xl bg-amber-500 text-ink-900">
            🎲
          </span>
          <span className="hidden sm:inline">{t('brand')}</span>
        </Link>

        <nav className="ms-2 hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  isActive ? 'bg-ink-900 text-cream-50' : 'text-ink-700 hover:bg-cream-100',
                )
              }
            >
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ms-auto hidden flex-1 max-w-xs lg:block">
          <div className="flex items-center gap-2 rounded-full border border-cream-200 bg-surface px-3 py-2">
            <SearchIcon width={18} height={18} className="text-ink-700/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('nav.search')}
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-700/40"
            />
          </div>
        </form>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <LanguageSwitcher />

          <Link
            to="/cart"
            aria-label={t('nav.cart')}
            className="relative grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-800 transition-colors hover:bg-cream-100"
          >
            <CartIcon width={20} height={20} />
            {count > 0 && (
              <span className="absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-brick-500 px-1 text-[10px] font-bold text-cream-50">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label={t('nav.menu')}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-cream-200 bg-surface text-ink-800 md:hidden cursor-pointer"
          >
            {open ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-cream-200/70 bg-cream-50 md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-3">
            <form onSubmit={submitSearch} className="mb-2">
              <div className="flex items-center gap-2 rounded-full border border-cream-200 bg-surface px-3 py-2">
                <SearchIcon width={18} height={18} className="text-ink-700/50" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('nav.search')}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </form>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors',
                    isActive ? 'bg-ink-900 text-cream-50' : 'text-ink-700 hover:bg-cream-100',
                  )
                }
              >
                {t(item.key)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
