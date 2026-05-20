'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import sl from '@/locales/sl.json'
import en from '@/locales/en.json'

type Locale = 'sl' | 'en'
type Translations = typeof sl

const translations: Record<Locale, Translations> = { sl, en }

type LangContextType = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (path: string) => string
}

const LangContext = createContext<LangContextType | null>(null)

function getNestedValue(obj: unknown, path: string): string {
  const keys = path.split('.')
  let current: unknown = obj
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key]
    } else {
      return path
    }
  }
  return typeof current === 'string' ? current : path
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('sl')

  const t = useCallback(
    (path: string) => getNestedValue(translations[locale], path),
    [locale],
  )

  return (
    <LangContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useTranslations() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useTranslations must be used within LangProvider')
  return ctx
}
