"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import Link from "next/link"
import { Shield, Users, Target, ArrowRight } from "lucide-react"

const values = [
  { key: "value1", icon: Shield },
  { key: "value2", icon: Users },
  { key: "value3", icon: Target },
]

export default function AboutPreview() {
  const { t } = useTranslations()

  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }}>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-6">{t("about.title")}</h2>
            <p className="text-text-muted leading-relaxed mb-4">{t("about.description")}</p>
            <p className="text-text-muted leading-relaxed mb-8">{t("about.mission")}</p>
            <Link href="/o-nas"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all duration-300 group cursor-pointer">
              {t("about.cta")} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="space-y-4">
            <h3 className="font-heading text-xl font-semibold text-text mb-6">{t("about.values")}</h3>
            {values.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-accent/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-text mb-1">{t("about." + item.key)}</h4>
                    <p className="text-sm text-text-muted">{t("about." + item.key + "Desc")}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
