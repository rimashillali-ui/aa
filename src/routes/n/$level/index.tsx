import { createFileRoute, Link } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'
import { getTracks, getSubjects, TRACK_LABELS, SUBJECT_LABELS, LEVEL_LABELS } from '~/lib/constants'

export const Route = createFileRoute('/n/$level/')({
  component: LevelPage,
})

function LevelPage() {
  const { level } = Route.useParams()
  const { t } = useLang()
  const tracks = getTracks(level)
  const hasTracks = tracks.length > 0
  const subjects = hasTracks ? [] : getSubjects(level)
  const levelLabel = LEVEL_LABELS[level as keyof typeof LEVEL_LABELS]
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        {levelLabel ? t(levelLabel.fr, levelLabel.ar) : level}
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {hasTracks
          ? tracks.map((track) => {
              const label = TRACK_LABELS[track]
              return (
                <Link
                  key={track}
                  to="/n/$level/f/$track"
                  params={{ level, track }}
                  className="flex flex-col items-center gap-2 p-6 rounded-xl border-2 hover:border-blue-500 transition bg-white"
                >
                  <span className="text-3xl">🎓</span>
                  <span className="font-semibold">{label ? t(label.fr, label.ar) : track}</span>
                </Link>
              )
            })
          : subjects.map((subject) => {
              const label = SUBJECT_LABELS[subject]
              return (
                <Link
                  key={subject}
                  to="/n/$level/$subject"
                  params={{ level, subject }}
                  className="flex items-center justify-center p-6 rounded-xl border-2 hover:border-blue-500 transition bg-white font-semibold"
                >
                  {label ? t(label.fr, label.ar) : subject}
                </Link>
              )
            })}
      </div>
    </div>
  )
}
