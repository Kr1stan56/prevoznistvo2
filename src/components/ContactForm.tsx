"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { Send, Check, Loader2 } from "lucide-react"
import { useState, type FormEvent } from "react"

type FormFields = { name: string; email: string; phone: string; message: string }
const initialForm: FormFields = { name: "", email: "", phone: "", message: "" }

export default function ContactForm() {
  const { t } = useTranslations()
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)
  const [formData, setFormData] = useState<FormFields>(initialForm)

  const updateField = (field: keyof FormFields, value: string) =>
    setFormData((d) => ({ ...d, [field]: value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    setSending(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) throw new Error("Napaka pri posiljanju")
      setSubmitted(true)
      setFormData(initialForm)
    } catch {
      setError("Prislo je do napake. Poskusite znova.")
    } finally { setSending(false) }
  }

  if (submitted) {
    return (
      <div className="p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col items-center gap-3 py-8">
        <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
          <Check className="w-7 h-7 text-green-600 dark:text-green-400" />
        </div>
        <p className="font-heading font-semibold text-text text-lg">{t("contact.success")}</p>
        <button onClick={() => { setSubmitted(false); setFormData(initialForm) }}
          className="text-sm text-accent hover:text-accent-hover transition-colors cursor-pointer">{t("contact.submit")}</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
      {error && <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 px-4 py-2 rounded-xl">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-name" className="block text-sm font-medium text-text mb-1.5">{t("contact.name")}</label>
          <input id="cf-name" type="text" required maxLength={100} value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all placeholder:text-text-muted"
            placeholder={t("contact.name")} />
        </div>
        <div>
          <label htmlFor="cf-email" className="block text-sm font-medium text-text mb-1.5">{t("contact.email")}</label>
          <input id="cf-email" type="email" required maxLength={200} value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all placeholder:text-text-muted"
            placeholder={t("contact.email")} />
        </div>
      </div>
      <div>
        <label htmlFor="cf-phone" className="block text-sm font-medium text-text mb-1.5">{t("contact.phone")}</label>
        <input id="cf-phone" type="tel" maxLength={30} value={formData.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all placeholder:text-text-muted"
          placeholder={t("contact.phone")} />
      </div>
      <div>
        <label htmlFor="cf-message" className="block text-sm font-medium text-text mb-1.5">{t("contact.message")}</label>
        <textarea id="cf-message" required rows={4} maxLength={2000} value={formData.message}
          onChange={(e) => updateField("message", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all placeholder:text-text-muted resize-none"
          placeholder={t("contact.message")} />
      </div>
      <button type="submit" disabled={sending}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-accent to-accent-hover text-white font-semibold text-sm hover:shadow-xl hover:shadow-accent/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed shadow-sm cursor-pointer">
        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        {sending ? "..." : t("contact.submit")}
      </button>
    </form>
  )
}
