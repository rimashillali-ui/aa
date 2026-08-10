import { createFileRoute, Link } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'
import { getSubjects, SUBJECT_LABELS, TRACK_LABELS, LEVEL_LABELS } from '~/lib/constants'

export const Route = createFileRoute('/n/$level/f/$track/')({
  component: TrackPage,
})

function TrackPage() {
  const { level, track } = Route.useParams()
  const { t } = useLang()
  const subjects = getSubjects(level, track)
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">
        {(() => {
          const l = LEVEL_LABELS[level as keyof typeof LEVEL_LABELS]
          return l ? t(l.fr, l.ar) : level
        })()}
      </h1>
      <p className="text-gray-500 mb-8">
        {(() => {
          const l = TRACK_LABELS[track]
          return l ? t(l.fr, l.ar) : track
        })()}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {subjects.map((subject) => {
          const label = SUBJECT_LABELS[subject]
          return (
            <Link
              key={subject}
              to="/n/$level/f/$track/$subject"
              params={{ level, track, subject }}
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
