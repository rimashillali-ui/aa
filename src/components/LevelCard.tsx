import { Link } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'
import { LEVEL_LABELS, type Level } from '~/lib/constants'

const ICONS: Record<string, string> = {
  '9eme': '📚',
  '1sec': '🎒',
  '2sc': '🔬',
  '3eme': '📐',
  'bac': '🎓',
}

export function LevelCard({ level }: { level: Level }) {
  const { t } = useLang()
  const label = LEVEL_LABELS[level]
  return (
    <Link
      to="/n/$level"
      params={{ level }}
      className="flex flex-col items-center gap-3 p-7 rounded-2xl border border-white/10 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(34,211,238,0.15)]"
      style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(16px) saturate(140%)' }}
    >
      <span className="text-4xl">{ICONS[level]}</span>
      <span className="font-semibold text-gray-800">{t(label.fr, label.ar)}</span>
    </Link>
  )
}
