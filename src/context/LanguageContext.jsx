import { useEffect, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { LanguageContext } from './useLanguage'

const STORAGE_KEY = 'vedai_language'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'ta' ? 'ta' : 'en'
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang)
    }
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ta' : 'en'))
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
