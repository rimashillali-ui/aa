import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { supabase } from '~/lib/supabase'
import { resolveSource } from '~/lib/source-resolver'
import { useLang } from '~/lib/i18n'
import { AdSlot } from '~/components/AdSlot'

const getPreview = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const { data: doc } = await supabase.from('documents').select('sources,title_ar,title_fr').eq('id', id).single()
    if (!doc) throw new Error('Introuvable')
    const url = await resolveSource(doc.sources as string[], 'preview')
    return { url, title_ar: doc.title_ar as string, title_fr: doc.title_fr as string }
  })

export const Route = createFileRoute('/preview/$id')({
  loader: ({ params }) => getPreview({ data: params.id }),
  component: PreviewPage,
})

function PreviewPage() {
  const { id } = Route.useParams()
  const { url, title_ar, title_fr } = Route.useLoaderData()
  const { t } = useLang()
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex items-center justify-between px-4 py-3 bg-white border-b">
        <h1 className="font-semibold text-gray-800 truncate max-w-[60%]">{t(title_fr, title_ar)}</h1>
        <a href={`/download/${id}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition">
          {t('Télécharger', 'تحميل')}
        </a>
      </div>
      <div className="flex flex-1 gap-2 p-2">
        <div className="hidden lg:block w-32">
          <AdSlot slot="sidebar_left" />
        </div>
        <div className="flex-1">
          {url ? (
            <iframe src={url} className="w-full h-[80vh] rounded border" title="Aperçu" loading="lazy" />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              {t('Document non disponible', 'الوثيقة غير متاحة')}
            </div>
          )}
        </div>
        <div className="hidden lg:block w-32">
          <AdSlot slot="sidebar_right" />
        </div>
      </div>
    </div>
  )
}
