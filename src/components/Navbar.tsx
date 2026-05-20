"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "@/hooks/useTranslations"
import ThemeToggle from "./ThemeToggle"
import LangToggle from "./LangToggle"
import { Truck, Menu, X } from "lucide-react"
import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "/", key: "nav.home" },
  { href: "/o-nas", key: "nav.about" },
  { href: "/storitve", key: "nav.services" },
  { href: "/kontakt", key: "nav.contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const { t } = useTranslations()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? "bg-surface shadow-md border-b border-border"
        : "bg-transparent"
    }`}>
      <div className="container-main flex items-center justify-between h-16 md:h-20">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <Truck className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-heading font-semibold text-sm leading-tight text-text">Avtoprevozništvo</p>
            <p className="font-heading text-[11px] text-text-muted -mt-0.5">Roman Brežnik s.p.</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link key={link.href} href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-accent bg-accent/10"
                    : "text-text-muted hover:text-text hover:bg-card-hover"
                }`}>
                {t(link.key)}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LangToggle />
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg border border-border bg-card-hover hover:bg-card transition-all cursor-pointer"
            aria-label="Meni">
            {mobileOpen ? <X className="w-5 h-5 text-text" /> : <Menu className="w-5 h-5 text-text" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}
            className="md:hidden border-t border-border bg-surface overflow-hidden">
            <div className="container-main py-4 flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link key={link.href} href={link.href} onClick={closeMobile}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-accent/10 text-accent"
                        : "text-text-muted hover:text-text hover:bg-card-hover"
                    }`}>
                    {t(link.key)}
                  </Link>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
