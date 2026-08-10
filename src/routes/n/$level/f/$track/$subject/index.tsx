import { createFileRoute, Link } from '@tanstack/react-router'
import { useLang } from '~/lib/i18n'
import { SECTIONS, SECTION_LABELS, TEXT_SUBJECTS, SUBJECT_LABELS } from '~/lib/constants'

export const Route = createFileRoute('/n/$level/f/$track/$subject/')({
  component: SubjectPageTrack,
})

function SubjectPageTrack() {
  const { level, track, subject } = Route.useParams()
  const { t } = useLang()
  const subjectLabel = SUBJECT_LABELS[subject]
  const visible = SECTIONS.filter((s) => !(s === 'texte' && !TEXT_SUBJECTS.has(subject)))
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">
        {subjectLabel ? t(subjectLabel.fr, subjectLabel.ar) : subject}
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {visible.map((section) => {
          const label = SECTION_LABELS[section as any]
          return (
            <Link
              key={section}
              to="/n/$level/f/$track/$subject/$section"
              params={{ level, track, subject, section }}
              className="flex items-center justify-center p-6 rounded-xl border-2 hover:border-blue-500 transition bg-white font-semibold"
            >
              {label ? t(label.fr, label.ar) : section}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
