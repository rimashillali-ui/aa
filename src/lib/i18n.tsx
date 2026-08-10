import { createContext, useContext, useEffect, useState } from 'react'

type Lang = 'fr' | 'ar'

type I18nContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (fr: string, ar: string) => string
  isRtl: boolean
}

const I18nContext = createContext<I18nContextType | null>(null)
const STORAGE_KEY = 'devoiratouna-lang'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'fr'
    return (localStorage.getItem(STORAGE_KEY) as Lang) ?? 'fr'
  })

  const setLang = (l: Lang) => {
    localStorage.setItem(STORAGE_KEY, l)
    setLangState(l)
  }

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
  }, [lang])

  const t = (fr: string, ar: string) => (lang === 'ar' ? ar : fr)

  return (
    <I18nContext.Provider value={{ lang, setLang, t, isRtl: lang === 'ar' }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
