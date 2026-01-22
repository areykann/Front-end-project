"use client"

import type React from "react"

import { useI18n } from "@/lib/i18n"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const { t } = useI18n()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <section id="iletisim" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground text-center">{t.contact.title}</h2>
        <p className="text-muted-foreground mb-12 text-center">{t.contact.description}</p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">E-posta</h3>
                <a
                  href={`mailto:${t.contact.info.email}`}
                  className="text-muted-foreground hover:text-accent transition"
                >
                  {t.contact.info.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Telefon</h3>
                <a
                  href={`tel:${t.contact.info.phone.replace(/\s/g, "")}`}
                  className="text-muted-foreground hover:text-accent transition"
                >
                  {t.contact.info.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Adres</h3>
                <p className="text-muted-foreground">{t.contact.info.address}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input type="text" placeholder={t.contact.name} required className="bg-card" />
              <Input type="text" placeholder={t.contact.company} className="bg-card" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input type="email" placeholder={t.contact.email} required className="bg-card" />
              <Input type="tel" placeholder={t.contact.phone} className="bg-card" />
            </div>
            <Textarea placeholder={t.contact.message} rows={5} required className="bg-card" />
            <Button type="submit" className="w-full rounded-full bg-primary hover:bg-secondary">
              {t.contact.send}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
