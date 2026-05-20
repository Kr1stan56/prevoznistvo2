"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight, Truck, Globe, Warehouse, ClipboardCheck, Clock, Shield } from "lucide-react"

const services = [
  { icon: Truck, titleKey: "services.service1", descKey: "services.service1Desc" },
  { icon: Globe, titleKey: "services.service2", descKey: "services.service2Desc" },
  { icon: Warehouse, titleKey: "services.service3", descKey: "services.service3Desc" },
  { icon: ClipboardCheck, titleKey: "services.service4", descKey: "services.service4Desc" },
]

const extras = [
  { icon: Clock, titleKey: "servicesPage.point1", descKey: "servicesPage.point1Desc" },
  { icon: Shield, titleKey: "servicesPage.point2", descKey: "servicesPage.point2Desc" },
  { icon: Globe, titleKey: "servicesPage.point3", descKey: "servicesPage.point3Desc" },
  { icon: ClipboardCheck, titleKey: "servicesPage.point4", descKey: "servicesPage.point4Desc" },
]

const images = [
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&h=500&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&h=500&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=500&fit=crop&auto=format",
]

export default function ServicesPage() {
  const { t } = useTranslations()

  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1920&h=600&fit=crop&auto=format')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/95 to-primary" />
        </div>
        <div className="container-main relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">{t("servicesPage.title")}</h1>
            <p className="text-lg text-white/60 max-w-xl">{t("servicesPage.heroSubtitle")}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-surface">
        <div className="container-main">
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-text-muted text-lg max-w-3xl mb-16">
            {t("servicesPage.desc")}
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
            {services.map((service, i) => {
              const Icon = service.icon
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group rounded-xl bg-card border border-border hover:border-accent/30 hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative h-56 overflow-hidden">
                    <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: "url(" + images[i] + ")" }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-lg bg-accent flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-text mb-3">{t(service.titleKey)}</h3>
                    <p className="text-text-muted leading-relaxed">{t(service.descKey)}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <h3 className="font-heading text-2xl font-semibold text-text mb-8">Dodatne storitve</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {extras.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 rounded-xl bg-card border border-border hover:border-accent/20 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <h4 className="font-heading font-semibold text-text mb-2">{t(item.titleKey)}</h4>
                  <p className="text-sm text-text-muted">{t(item.descKey)}</p>
                </motion.div>
              )
            })}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center">
            <Link href="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all duration-300 group cursor-pointer">
              Pridobite ponudbo <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
