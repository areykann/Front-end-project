"use client"

import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CollectionsSection } from "@/components/collections-section"
import { CorporateSection } from "@/components/corporate-section"
import { DesignSection } from "@/components/design-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <CollectionsSection />
      <CorporateSection />
      <DesignSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
