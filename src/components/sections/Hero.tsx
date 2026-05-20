"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  const { t } = useTranslations()

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1920&h=1080&fit=crop&auto=format')] bg-cover bg-center bg-no-repeat opacity-40 dark:opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      </div>

      <div className="relative z-20 container-main pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              {t("hero.title")}
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="text-lg sm:text-xl text-white/60 max-w-xl mb-10 leading-relaxed">
              {t("hero.subtitle")}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4">
              <Link href="/kontakt"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-all duration-300 group cursor-pointer">
                {t("hero.cta")} <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/o-nas"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border border-white/20 text-white/80 font-semibold text-sm hover:bg-white/5 hover:text-white transition-all duration-300 cursor-pointer">
                {t("hero.learnMore")}
              </Link>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop&auto=format')] bg-cover bg-center" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
