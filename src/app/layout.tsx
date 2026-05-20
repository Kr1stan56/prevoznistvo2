import type { Metadata } from "next"
import { Poppins, Open_Sans } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/Providers"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: {
    default: "Avtoprevozništvo Roman Brežnik s.p.",
    template: "%s | Avtoprevozništvo Roman Brežnik",
  },
  description: "Zanesljiv cestni tovorni prevoz. Vaš partner v transportu in logistiki že od leta 1998.",
  keywords: ["prevozništvo", "cestni tovorni prevoz", "transport", "logistika", "Celje", "Roman Brežnik", "mednarodni prevoz"],
  openGraph: {
    title: "Avtoprevozništvo Roman Brežnik s.p.",
    description: "Zanesljiv cestni tovorni prevoz - vas partner v transportu in logistiki že od leta 1998.",
    locale: "sl_SI",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sl" suppressHydrationWarning className={`${poppins.variable} ${openSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme:dark)").matches)){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark")}}catch(e){}})();`,
        }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-text transition-colors duration-300">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
