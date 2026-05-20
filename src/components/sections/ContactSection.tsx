"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

export default function ContactSection() {
  const { t } = useTranslations()

  return (
    <section className="py-20 md:py-28 bg-surface-alt">
      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4">{t("contact.title")}</h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">{t("contact.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="space-y-4">
            <div className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-text mb-1">{t("contactPage.info")}</h4>
                <p className="text-sm text-text-muted">{t("contact.address")}</p>
                <p className="text-sm text-text-muted">{t("contact.idLabel")}</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-text mb-1">Kontakt</h4>
                <p className="text-sm text-text-muted">{t("contact.phoneLabel")} 041 763 799</p>
                <p className="text-sm text-text-muted">{t("contact.emailLabel")} info@breznik-transport.si</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h4 className="font-heading font-semibold text-text mb-1">{t("contactPage.openingHours")}</h4>
                <p className="text-sm text-text-muted">{t("contactPage.weekdays")}</p>
                <p className="text-sm text-text-muted">{t("contactPage.saturday")}</p>
                <p className="text-sm text-text-muted">{t("contactPage.sunday")}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="p-8 md:p-10 rounded-xl bg-card border border-border">
              <p className="text-sm text-accent font-semibold uppercase tracking-wider mb-2">
                {t("contactPage.getInTouch")}
              </p>
              <h3 className="font-heading text-2xl md:text-3xl font-bold text-text mb-4">
                {t("contact.title")}
              </h3>
              <p className="text-text-muted mb-8 max-w-md">
                {t("contactPage.heroSubtitle")}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a href="tel:+38641763799"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all duration-300 cursor-pointer">
                  <Phone className="w-4 h-4" />
                  041 763 799
                </a>
                <a href="mailto:info@breznik-transport.si"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-accent/30 text-accent font-semibold text-sm hover:bg-accent/5 transition-all duration-300 cursor-pointer">
                  <Mail className="w-4 h-4" />
                  info@breznik-transport.si
                </a>
              </div>

              <Link href="/kontakt"
                className="inline-flex items-center gap-2 text-text-muted hover:text-accent text-sm transition-colors group/link cursor-pointer">
                Več kontaktnih informacij
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
