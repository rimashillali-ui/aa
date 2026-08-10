import { Link } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'

export function Navbar() {
  const { lang, setLang, t } = useLang()
  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white border-b shadow-sm">
      <Link to="/" className="font-bold text-xl text-blue-700">
        {t('Devoiratouna', 'دوفواراتونا')}
      </Link>
      <div className="flex items-center gap-3">
        <Link to="/auth" className="text-sm text-gray-500 hover:text-gray-800">
          {t('Admin', 'الإدارة')}
        </Link>
        <button
          onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')}
          className="px-3 py-1 rounded-full border text-sm font-medium hover:bg-gray-100 transition"
        >
          {lang === 'fr' ? 'عربي' : 'FR'}
        </button>
      </div>
    </nav>
  )
}
