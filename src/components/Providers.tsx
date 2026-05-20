"use client"

import { ThemeProvider } from "next-themes"
import { LangProvider } from "@/hooks/useTranslations"
import type { ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LangProvider>{children}</LangProvider>
    </ThemeProvider>
  )
}
