import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env['VITE_SUPABASE_URL'] as string
const supabaseAnonKey = import.meta.env['VITE_SUPABASE_ANON_KEY'] as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export function getAdminClient() {
  const serviceKey = process.env['SUPABASE_SERVICE_ROLE_KEY']
  if (!serviceKey) throw new Error('SUPABASE_SERVICE_ROLE_KEY manquante')
  return createClient(supabaseUrl, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
}

export type Document = {
  id: string
  level: string
  track: string | null
  subject: string
  section: string
  term: string | null
  exam_slot: string | null
  title_ar: string
  title_fr: string
  sources: string[]
  created_at: string
  updated_at: string
}

export type Article = {
  id: string
  level: string | null
  track: string | null
  subject: string | null
  section: string
  title_ar: string
  title_fr: string
  content_html_ar: string
  content_html_fr: string
  created_at: string
  updated_at: string
}

export type Ad = {
  id: string
  slot: string
  provider: 'propellerads' | 'custom'
  code_html: string | null
  image_url: string | null
  link_url: string | null
  enabled: boolean
}
