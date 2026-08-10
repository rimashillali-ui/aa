import { Link } from '@tanstack/react-router'
import { FileText } from 'lucide-react'
import { useLang } from '~/lib/i18n'
import type { Document } from '~/lib/supabase'

export function DocumentCard({ doc }: { doc: Document }) {
  const { t } = useLang()
  return (
    <div className="flex items-center justify-between p-4 rounded-lg border bg-white hover:shadow-sm transition">
      <div className="flex items-center gap-3">
        <FileText className="text-blue-500" size={20} />
        <span className="font-medium text-gray-800">{t(doc.title_fr, doc.title_ar)}</span>
      </div>
      <Link
        to="/preview/$id"
        params={{ id: doc.id }}
        className="px-3 py-1 text-sm bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
      >
        {t('Aperçu', 'معاينة')}
      </Link>
    </div>
  )
}
