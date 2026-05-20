"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import { Truck, Globe, Warehouse, ClipboardCheck } from "lucide-react"
import Link from "next/link"

const icons = [Truck, Globe, Warehouse, ClipboardCheck]
const images = [
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop&auto=format",
]

export default function Services() {
  const { t } = useTranslations()

  const services = [
    { title: t("services.service1"), desc: t("services.service1Desc") },
    { title: t("services.service2"), desc: t("services.service2Desc") },
    { title: t("services.service3"), desc: t("services.service3Desc") },
    { title: t("services.service4"), desc: t("services.service4Desc") },
  ]

  return (
    <section className="py-20 md:py-28 bg-surface-alt">
      <div className="container-main">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-text mb-4">{t("services.title")}</h2>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">{t("services.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = icons[i]
            return (
              <motion.div key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-card rounded-xl border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url(" + images[i] + ")" }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-text mb-2">{service.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }} className="text-center mt-12">
          <Link href="/storitve"
            className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:text-accent-hover transition-colors group cursor-pointer">
            Poglej vse storitve <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
