import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import { supabase } from '~/lib/supabase'
import { resolveSource } from '~/lib/source-resolver'
import { AdSlot } from '~/components/AdSlot'
import { useLang } from '~/lib/i18n'

const getDownload = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const { data: doc } = await supabase.from('documents').select('sources,title_ar,title_fr').eq('id', id).single()
    if (!doc) throw new Error('Introuvable')
    const url = await resolveSource(doc.sources as string[], 'download')
    return { url, title_ar: doc.title_ar as string, title_fr: doc.title_fr as string }
  })

export const Route = createFileRoute('/download/$id')({
  loader: ({ params }) => getDownload({ data: params.id }),
  component: DownloadPage,
})

function DownloadPage() {
  const { url, title_ar, title_fr } = Route.useLoaderData()
  const { t } = useLang()
  const [seconds, setSeconds] = useState(15)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (seconds <= 0) { setReady(true); return }
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])
  return (
    <div className="max-w-2xl mx-auto px-4 py-12 text-center">
      <div className="fixed top-0 left-0"><AdSlot slot="corner_tl" /></div>
      <div className="fixed top-0 right-0"><AdSlot slot="corner_tr" /></div>
      <div className="fixed bottom-0 left-0"><AdSlot slot="corner_bl" /></div>
      <div className="fixed bottom-0 right-0"><AdSlot slot="corner_br" /></div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">{t(title_fr, title_ar)}</h1>
      <p className="text-gray-500 mb-8">{t('Téléchargement disponible dans', 'التحميل متاح خلال')}{seconds}s</p>
      <button
        disabled={!ready || !url}
        onClick={() => { if (url) window.location.href = url }}
        className="px-8 py-3 bg-green-600 text-white rounded-full text-lg font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-700 transition"
      >
        {ready ? t('Télécharger maintenant', 'تحميل الآن') : `⏳ ${seconds}s`}
      </button>
      <div className="mt-8"><AdSlot slot="inlist" /></div>
    </div>
  )
}
