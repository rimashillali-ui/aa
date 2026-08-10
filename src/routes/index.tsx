import { createFileRoute } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'
import { LevelCard } from '~/components/LevelCard'
import { LEVELS } from '~/lib/constants'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { t } = useLang()
  return (
    <div className="relative max-w-5xl mx-auto px-4 py-20 sm:py-28 z-10">
      <div className="text-center mb-16">
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-[0_0_50px_rgba(34,211,238,0.35)]">
          <span className="bg-gradient-to-r from-cyan-300 via-indigo-400 to-emerald-300 bg-clip-text text-transparent">
            {t('Devoiratouna', 'دوفواراتونا')}
          </span>
        </h1>
        <p className="text-xl sm:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
          {t('La plateforme éducative tunisienne — cours, séries et devoirs', 'المنصة التربوية التونسية — دروس، سلاسل وفروض')}
        </p>
      </div>

      <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-10 text-center tracking-tight">
        {t('Choisir un niveau', 'اختر المستوى')}
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
        {LEVELS.map((level) => (
          <LevelCard key={level} level={level} />
        ))}
      </div>
    </div>
  )
}
