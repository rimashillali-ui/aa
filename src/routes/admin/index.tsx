import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { supabase } from '~/lib/supabase'
import { useLang } from '~/lib/i18n'
import { LEVELS, getTracks, getSubjects, SECTIONS, AD_SLOTS, getExamSlots } from '~/lib/constants'
import type { Document, Article, Ad } from '~/lib/supabase'

export const Route = createFileRoute('/admin/')({
  component: AdminPage,
})

function AdminPage() {
  const { t } = useLang()
  const [tab, setTab] = useState<'documents' | 'articles' | 'ads' | 'settings' | 'roles'>('documents')
  const [user, setUser] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      if (data.user) {
        supabase.rpc('has_role', { p_role: 'admin' }).then(({ data: isAdm }) => setIsAdmin(!!isAdm))
      }
    })
  }, [])

  if (!user) return (
    <div className="max-w-md mx-auto py-20 text-center">
      <p className="text-gray-500 mb-4">{t('Vous devez être connecté', 'يجب تسجيل الدخول')}</p>
      <a href="/auth" className="text-blue-600 underline">{t('Se connecter', 'تسجيل الدخول')}</a>
    </div>
  )

  const tabs = [
    { id: 'documents', label: t('Documents', 'الوثائق') },
    { id: 'articles', label: t('Articles', 'المقالات') },
    { id: 'ads', label: t('Publicités', 'الإعلانات') },
    { id: 'settings', label: t('Paramètres', 'الإعدادات') },
    { id: 'roles', label: t('Rôles', 'الأدوار') },
  ] as const

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('Panneau admin', 'لوحة الإدارة')}</h1>
      <div className="flex gap-1 mb-8 border-b overflow-x-auto">
        {tabs.map((t_) => (
          <button
            key={t_.id}
            onClick={() => setTab(t_.id)}
            className={`px-4 py-2 whitespace-nowrap font-medium border-b-2 transition ${tab === t_.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500'}`}
          >
            {t_.label}
          </button>
        ))}
      </div>
      {!isAdmin && tab !== 'roles' && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-yellow-700 text-sm">
          {t('Accès admin requis pour modifier', 'مطلوب صلاحية المدير للتعديل')}
        </div>
      )}
      {tab === 'documents' && <DocumentsTab />}
      {tab === 'articles' && <ArticlesTab />}
      {tab === 'ads' && <AdsTab />}
      {tab === 'settings' && <SettingsTab />}
      {tab === 'roles' && <RolesTab isAdmin={isAdmin} setIsAdmin={setIsAdmin} />}
    </div>
  )
}

function DocumentsTab() {
  const { t } = useLang()
  const [docs, setDocs] = useState<Document[]>([])
  const [form, setForm] = useState({
    level: '', track: '', subject: '', section: '',
    term: '', exam_slot: '', title_ar: '', title_fr: '', sources: ['', '', '', '']
  })
  const [editId, setEditId] = useState<string | null>(null)

  const load = async () => {
    const { data } = await supabase.from('documents').select('*').order('created_at', { ascending: false }).limit(50)
    setDocs((data ?? []) as Document[])
  }

  useEffect(() => { load() }, [])

  const save = async () => {
    const sources = form.sources.filter(Boolean)
    const payload = {
      ...form,
      sources,
      track: form.track || null,
      term: form.term || null,
      exam_slot: form.exam_slot || null,
    }
    if (editId) await supabase.from('documents').update(payload).eq('id', editId)
    else await supabase.from('documents').insert(payload)
    setForm({ level: '', track: '', subject: '', section: '', term: '', exam_slot: '', title_ar: '', title_fr: '', sources: ['', '', '', ''] })
    setEditId(null)
    load()
  }

  const del = async (id: string) => {
    await supabase.from('documents').delete().eq('id', id)
    load()
  }

  const tracks = getTracks(form.level)
  const subjects = getSubjects(form.level, form.track || undefined)

  return (
    <div className="flex flex-col gap-6">
      <div className="p-4 border rounded-lg bg-white flex flex-col gap-3">
        <h2 className="font-semibold">{editId ? t('Modifier', 'تعديل') : t('Ajouter', 'إضافة')}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value, track: '', subject: '' })} className="border rounded px-2 py-1">
            <option value="">{t('Niveau', 'المستوى')}</option>
            {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          {tracks.length > 0 && (
            <select value={form.track} onChange={(e) => setForm({ ...form, track: e.target.value, subject: '' })} className="border rounded px-2 py-1">
              <option value="">{t('Filière', 'الشعبة')}</option>
              {tracks.map((tr) => <option key={tr} value={tr}>{tr}</option>)}
            </select>
          )}
          <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="border rounded px-2 py-1">
            <option value="">{t('Matière', 'المادة')}</option>
            {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <input placeholder={t('Term', 'الفصل')} value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })} className="border rounded px-2 py-1" />
          <input placeholder={t('Exam slot', 'فتحة الامتحان')} value={form.exam_slot} onChange={(e) => setForm({ ...form, exam_slot: e.target.value })} className="border rounded px-2 py-1" />
          <select value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })} className="border rounded px-2 py-1">
            <option value="">Section</option>
            {SECTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <input placeholder={t('Titre FR', 'العنوان الفرنسي')} value={form.title_fr} onChange={(e) => setForm({ ...form, title_fr: e.target.value })} className="border rounded px-2 py-1" />
        <input placeholder={t('Titre AR', 'العنوان العربي')} value={form.title_ar} onChange={(e) => setForm({ ...form, title_ar: e.target.value })} className="border rounded px-2 py-1" />
        <div className="grid grid-cols-4 gap-2">
          {form.sources.map((s, i) => (
            <input key={i} placeholder={`Source ${i + 1}`} value={s} onChange={(e) => {
              const arr = [...form.sources]
              arr[i] = e.target.value
              setForm({ ...form, sources: arr })
            }} className="border rounded px-2 py-1 text-sm" />
          ))}
        </div>
        <button onClick={save} className="py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">{t('Enregistrer', 'حفظ')}</button>
      </div>
      <div className="flex flex-col gap-2">
        {docs.map((doc) => (
          <div key={doc.id} className="flex items-center justify-between p-3 border rounded bg-white">
            <span className="text-sm">{doc.title_fr} / {doc.title_ar}</span>
            <div className="flex gap-2">
              <button onClick={() => setEditId(doc.id)} className="text-sm text-blue-600">{t('Modifier', 'تعديل')}</button>
              <button onClick={() => del(doc.id)} className="text-sm text-red-600">{t('Supprimer', 'حذف')}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ArticlesTab() {
  return <div><h2>Articles</h2></div>
}

function AdsTab() {
  return <div><h2>Ads</h2></div>
}

function SettingsTab() {
  return <div><h2>Settings</h2></div>
}

function RolesTab({ isAdmin, setIsAdmin }: { isAdmin: boolean; setIsAdmin: (v: boolean) => void }) {
  return <div><h2>Roles</h2></div>
}
