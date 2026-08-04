import { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react'
import { translations } from './translations'

const LangContext = createContext(null)
const STORAGE_KEY = 'gmp.lang'

export function LangProvider({ children }) {
  const [lang, setLang] = useState('es')

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    const initial = stored === 'en' || stored === 'es' ? stored : 'es'
    setLang(initial)
  }, [])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, lang)
    }
  }, [lang])

  const t = useCallback(
    (key) => {
      const dict = translations[lang] || translations.es
      const parts = key.split('.')
      let node = dict
      for (const p of parts) {
        if (node && typeof node === 'object' && p in node) node = node[p]
        else return key
      }
      return node
    },
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
