import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const columns = [
    {
      title: t('footer.shop'),
      links: [
        { label: t('nav.products'), to: '/products' },
        { label: t('nav.cart'), to: '/cart' },
      ],
    },
    {
      title: t('footer.account'),
      links: [{ label: t('nav.dashboard'), to: '/dashboard' }],
    },
    {
      title: t('footer.help'),
      links: [{ label: t('nav.contact'), to: '/contact' }],
    },
  ]

  return (
    <footer className="mt-20 bg-ink-900 text-cream-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-lg font-extrabold text-cream-50">
            <span className="grid size-9 place-items-center rounded-xl bg-amber-500 text-ink-900">
              🎲
            </span>
            {t('brand')}
          </div>
          <p className="mt-4 max-w-xs text-sm text-cream-100/70">{t('footer.tagline')}</p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-bold uppercase tracking-wide text-amber-400">
              {col.title}
            </h4>
            <ul className="mt-4 space-y-2">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream-100/80 transition-colors hover:text-cream-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-cream-100/10 py-5 text-center text-xs text-cream-100/60">
        <div>
          © {year} {t('brand')} — {t('footer.rights')}
        </div>
        <div className="mt-1">
          Developed by{' '}
          <a
            href="https://github.com/ParsaDokhtMohammadi"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-amber-400 transition-colors hover:text-amber-500"
          >
            Parsa Dokht Mohammadi
          </a>
        </div>
      </div>
    </footer>
  )
}
