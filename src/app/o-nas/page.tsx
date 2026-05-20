"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Shield, Users, Clock } from "lucide-react"

const highlights = [
  { icon: Clock, textKey: "aboutPage.para1" },
  { icon: Shield, textKey: "aboutPage.para2" },
  { icon: Users, textKey: "aboutPage.para3" },
]

export default function AboutPage() {
  const { t } = useTranslations()

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&h=600&fit=crop&auto=format')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />
        </div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">{t("aboutPage.title")}</h1>
            <p className="text-lg text-white/60 max-w-xl">{t("aboutPage.heroSubtitle")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-5">
              {highlights.map((item, i) => {
                const Icon = item.icon
                return (
                  <div key={i} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                    <p className="text-text-muted leading-relaxed">{t(item.textKey)}</p>
                  </div>
                )
              })}
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop&auto=format)" }} />
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mt-16 text-center">
            <Link href="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all duration-300 group cursor-pointer">
              {t("about.cta")} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
