import Hero from "@/components/sections/Hero"
import Services from "@/components/sections/Services"
import AboutPreview from "@/components/sections/AboutPreview"
import Stats from "@/components/sections/Stats"
import ContactSection from "@/components/sections/ContactSection"

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Stats />
      <Services />
      <ContactSection />
    </>
  )
}
