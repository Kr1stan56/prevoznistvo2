"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { Languages } from "lucide-react"

export default function LangToggle() {
  const { locale, setLocale } = useTranslations()

  return (
    <button onClick={() => setLocale(locale === "sl" ? "en" : "sl")}
      className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-card-hover hover:bg-card transition-colors duration-200 cursor-pointer text-sm font-medium text-text-muted">
      <Languages className="w-[15px] h-[15px]" />
      <span className="text-xs font-semibold tracking-wider">{locale === "sl" ? "EN" : "SL"}</span>
    </button>
  )
}
