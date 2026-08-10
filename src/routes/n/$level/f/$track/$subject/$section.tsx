import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { supabase } from '~/lib/supabase'
import { useLang } from '~/lib/i18n'
import { ARTICLE_SECTIONS, ARABIC_ONLY_SECTIONS, SECTION_LABELS, getExamSlots, TERMS } from '~/lib/constants'
import { DocumentCard } from '~/components/DocumentCard'
import type { Document, Article } from '~/lib/supabase'

const fetchDocsTrack = createServerFn({ method: 'GET' })
  .validator((d: { level: string; track: string; subject: string; section: string }) => d)
  .handler(async ({ data }) => {
    const { data: docs } = await supabase.from('documents').select('*').eq('level', data.level).eq('track', data.track).eq('subject', data.subject).eq('section', data.section).order('created_at', { ascending: false })
    return (docs ?? []) as Document[]
  })

const fetchArticlesTrack = createServerFn({ method: 'GET' })
  .validator((d: { level: string; track: string; subject: string; section: string }) => d)
  .handler(async ({ data }) => {
    const { data: articles } = await supabase.from('articles').select('*').eq('level', data.level).eq('track', data.track).eq('subject', data.subject).eq('section', data.section)
    return (articles ?? []) as Article[]
  })

export const Route = createFileRoute('/n/$level/f/$track/$subject/$section')({
  loader: async ({ params }) => {
    const isArticle = ARTICLE_SECTIONS.has(params.section as any)
    if (isArticle) return { type: 'articles' as const, data: await fetchArticlesTrack({ data: params }) }
    return { type: 'docs' as const, data: await fetchDocsTrack({ data: params }) }
  },
  component: SectionPageTrack,
})

function SectionPageTrack() {
  const { level, track, subject, section } = Route.useParams()
  const { data, type } = Route.useLoaderData()
  const { t, lang } = useLang()
  const label = SECTION_LABELS[section as any]
  const isArOnly = ARABIC_ONLY_SECTIONS.has(section as any)
  const displayLang = isArOnly ? 'ar' : lang

  return (
    <div className={`max-w-4xl mx-auto px-4 py-10 ${isArOnly ? 'rtl' : ''}`}>
      <h1 className="text-2xl font-bold text-gray-800 mb-8">{label ? t(label.fr, label.ar) : section}</h1>
      {section === 'devoirs' ? (
        <DevoirsViewTrack docs={data as Document[]} subject={subject} t={t} />
      ) : type === 'articles' ? (
        <ArticlesViewTrack articles={data as Article[]} lang={displayLang} />
      ) : (
        <div className="flex flex-col gap-3">
          {(data as Document[]).map((doc) => <DocumentCard key={doc.id} doc={doc} />)}
        </div>
      )}
    </div>
  )
}

function DevoirsViewTrack({ docs, subject, t }: { docs: Document[]; subject: string; t: (fr: string, ar: string) => string }) {
  const slots = getExamSlots(subject)
  return (
    <div className="flex flex-col gap-6">
      {TERMS.map((term) => (
        <div key={term}>
          <h2 className="text-lg font-semibold mb-3">{term}</h2>
          {(slots[term] ?? []).map((slot) => {
            const slotDocs = docs.filter((d) => d.term === term && d.exam_slot === slot)
            return (
              <div key={slot} className="mb-4">
                <h3 className="font-medium text-gray-600 mb-2">{slot}</h3>
                <div className="flex flex-col gap-2">
                  {slotDocs.map((doc) => <DocumentCard key={doc.id} doc={doc} />)}
                </div>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function ArticlesViewTrack({ articles, lang }: { articles: Article[]; lang: string }) {
  return (
    <div className="flex flex-col gap-4">
      {articles.map((article) => (
        <a key={article.id} href={`/article/${article.id}`} className="p-4 rounded-lg border bg-white hover:shadow-sm transition">
          <h3 className="font-semibold text-gray-800">{lang === 'ar' ? article.title_ar : article.title_fr}</h3>
        </a>
      ))}
    </div>
  )
}
