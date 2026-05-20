"use client"

import { useTranslations } from "@/hooks/useTranslations"
import { motion } from "framer-motion"
import { Calendar, Smile, MapPin, Package } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const stats = [
  { key: "years", icon: Calendar, value: 25, suffix: "+" },
  { key: "routes", icon: Smile, value: 150, suffix: "+" },
  { key: "countries", icon: MapPin, value: 12, suffix: "" },
  { key: "deliveries", icon: Package, value: 5000, suffix: "+" },
]

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const counted = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const duration = 2000
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} className="font-heading text-4xl sm:text-5xl font-bold text-accent tabular-nums">{count}{suffix}</span>
}

export default function Stats() {
  const { t } = useTranslations()

  return (
    <section className="py-20 bg-primary">
      <div className="container-main">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div key={stat.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center">
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/10">
                  <Icon className="w-7 h-7 text-accent" />
                </div>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <p className="text-sm text-white/50 mt-2">{t("stats." + stat.key)}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
