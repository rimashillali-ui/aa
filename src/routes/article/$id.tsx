import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { supabase } from '~/lib/supabase'
import { useLang } from '~/lib/i18n'
import type { Article } from '~/lib/supabase'

const getArticle = createServerFn({ method: 'GET' })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const { data } = await supabase.from('articles').select('*').eq('id', id).single()
    return data as Article
  })

export const Route = createFileRoute('/article/$id')({
  loader: ({ params }) => getArticle({ data: params.id }),
  component: ArticlePage,
})

function ArticlePage() {
  const article = Route.useLoaderData()
  const { lang } = useLang()
  const isTexte = article.section === 'texte'
  const displayLang = isTexte ? 'ar' : lang
  return (
    <div className={`max-w-3xl mx-auto px-4 py-10 ${displayLang === 'ar' ? 'rtl' : ''}`}>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{displayLang === 'ar' ? article.title_ar : article.title_fr}</h1>
      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: displayLang === 'ar' ? article.content_html_ar : article.content_html_fr }} />
    </div>
  )
}
