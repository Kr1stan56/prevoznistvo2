"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import { Truck, Phone, Mail, MapPin, Clock, Copy, Check, ExternalLink } from "lucide-react"
import { useState, useCallback } from "react"
import ContactForm from "@/components/ContactForm"

function CopyBtn({ value, label, icon: Icon }: { value: string; label: string; icon: typeof Phone | typeof Mail }) {
  const [copied, setCopied] = useState(false)

  const handleClick = useCallback(() => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }, [value])

  return (
    <button
      onClick={handleClick}
      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-card border border-border shadow-sm hover:border-accent/30 hover:shadow-md transition-all text-sm font-medium cursor-pointer group"
    >
      <Icon className="w-5 h-5 text-accent" />
      <span className="text-text">{label}</span>
      {copied ? (
        <>
          <Check className="w-4 h-4 text-green-500" />
          <span className="text-green-500 text-xs font-semibold">Kopirano!</span>
        </>
      ) : (
        <Copy className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  )
}

export default function ContactPage() {
  const { t } = useTranslations()

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden" style={{ backgroundColor: "#0F172A" }}>
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
        <div className="absolute inset-0 opacity-[0.04]">
          <div className="w-full h-full bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.3)_1px,_transparent_0)]" style={{ backgroundSize: "40px 40px" }} />
        </div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">{t("contactPage.title")}</h1>
            <p className="text-lg text-white/60 max-w-xl">{t("contactPage.heroSubtitle")}</p>

          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="font-heading text-2xl font-semibold text-text mb-8">{t("contactPage.getInTouch")}</h2>

              <div className="space-y-4">
                <CopyBtn value="041 763 799" label="041 763 799" icon={Phone} />
                <CopyBtn value="info@breznik-transport.si" label="info@breznik-transport.si" icon={Mail} />
                <ContactForm />

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-text mb-1">{t("contactPage.openingHours")}</h4>
                    <p className="text-text-muted text-sm">{t("contactPage.weekdays")}</p>
                    <p className="text-text-muted text-sm">{t("contactPage.saturday")}</p>
                    <p className="text-text-muted text-sm">{t("contactPage.sunday")}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-text mb-2">{t("contactPage.info")}</h4>
                    <p className="text-text-muted text-sm">{t("contact.address")}</p>
                    <p className="text-text-muted text-sm">ID DDV: SI34086218</p>
                    <p className="text-text-muted text-sm">Matična št.: 1236512000</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                  <div className="w-full aspect-[4/3] relative overflow-hidden bg-primary">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: "url(https://poisci.me/wp-content/uploads/2020/01/9a989b393d7a707c9283-tovornjak.jpeg)",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm text-white text-xs font-medium">
                        <Truck className="w-3.5 h-3.5" />
                        Avtoprevozništvo Roman Brežnik s.p.
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-card">
                    <h3 className="font-heading text-xl font-semibold text-text mb-1">Avtoprevozništvo Roman Brežnik s.p.</h3>
                    <p className="text-text-muted text-sm">{t("about.description")}</p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
                  <div className="p-5 bg-card">
                    <h4 className="font-heading font-semibold text-text mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      {t("contact.address")}
                    </h4>
                    <div className="rounded-xl overflow-hidden border border-border h-48">
                      <iframe
                        src="https://www.openstreetmap.org/export/embed.html?bbox=15.244%2C46.215%2C15.284%2C46.245&amp;layer=mapnik&amp;marker=46.230%2C15.264"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Zemljevid - Lopata 16, Celje"
                      />
                    </div>
                    <a
                      href="https://www.openstreetmap.org/?mlat=46.230&amp;mlon=15.264#map=15/46.230/15.264"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover mt-2 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Odpri v zemljevidu
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
