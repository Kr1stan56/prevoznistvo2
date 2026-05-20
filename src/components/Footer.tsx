"use client"

import Link from "next/link"
import { useTranslations } from "@/hooks/useTranslations"
import { Truck, Phone, Mail, MapPin, ArrowUp } from "lucide-react"

export default function Footer() {
  const { t } = useTranslations()
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="bg-primary text-white">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-heading font-semibold text-sm text-white">Avtoprevozništvo</p>
                <p className="font-heading text-xs text-white/50">Roman Brežnik s.p.</p>
              </div>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">{t("about.description")}</p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-xs mb-4 uppercase tracking-wider text-accent">{t("footer.services")}</h4>
            <ul className="space-y-3">
              <li><Link href="/storitve" className="text-sm text-white/50 hover:text-accent transition-colors">{t("services.service1")}</Link></li>
              <li><Link href="/storitve" className="text-sm text-white/50 hover:text-accent transition-colors">{t("services.service2")}</Link></li>
              <li><Link href="/storitve" className="text-sm text-white/50 hover:text-accent transition-colors">{t("services.service3")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-xs mb-4 uppercase tracking-wider text-accent">{t("footer.links")}</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-sm text-white/50 hover:text-accent transition-colors">{t("nav.home")}</Link></li>
              <li><Link href="/o-nas" className="text-sm text-white/50 hover:text-accent transition-colors">{t("nav.about")}</Link></li>
              <li><Link href="/storitve" className="text-sm text-white/50 hover:text-accent transition-colors">{t("nav.services")}</Link></li>
              <li><Link href="/kontakt" className="text-sm text-white/50 hover:text-accent transition-colors">{t("nav.contact")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-xs mb-4 uppercase tracking-wider text-accent">{t("footer.contactInfo")}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" /><span className="text-sm text-white/50">{t("contact.address")}</span></li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-accent shrink-0" /><span className="text-sm text-white/50">041 763 799</span></li>
              <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-accent shrink-0" /><span className="text-sm text-white/50">info@breznik-transport.si</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">&copy; 2026 Avtoprevozništvo Roman Brežnik s.p. {t("footer.rights")}</p>
          <button onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-white/40 hover:text-accent transition-colors cursor-pointer">
            <ArrowUp className="w-4 h-4" /> Na vrh
          </button>
        </div>
      </div>
    </footer>
  )
}
