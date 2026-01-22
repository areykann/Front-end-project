"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n"
import { Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Navbar() {
  const { t, locale, setLocale } = useI18n()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleLanguage = () => {
    setLocale(locale === "tr" ? "en" : "tr")
  }

  const navLinks = [
    { href: "#koleksiyonlar", label: t.nav.collections },
    { href: "#kurumsal", label: t.nav.corporate },
    { href: "#tasarla", label: t.nav.design },
    { href: "#hakkimizda", label: t.nav.about },
    { href: "#iletisim", label: t.nav.contact },
  ]

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-md fixed w-full z-50 top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <a href="#home">
              <Image src="/images/logo.png" alt="İşte Kutu Logo" width={72} height={72} className="h-[72px] w-auto" />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-primary hover:text-accent font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-primary hover:text-accent hover:bg-primary/10"
            >
              <Globe className="h-4 w-4" />
              <span className="uppercase">{locale}</span>
            </Button>

            {/* Get Quote Button */}
            <a
              href="#iletisim"
              className="hidden md:inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full font-medium hover:bg-accent/90 transition"
            >
              {t.nav.getQuote}
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-primary focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-3 text-primary hover:bg-primary/10 hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="px-4 py-3">
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-accent text-accent-foreground px-4 py-2 rounded-full font-medium hover:bg-accent/90 transition"
            >
              {t.nav.getQuote}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
