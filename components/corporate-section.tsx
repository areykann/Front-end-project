"use client"

import { useI18n } from "@/lib/i18n"

export function CorporateSection() {
  const { t } = useI18n()

  return (
    <section id="kurumsal" className="py-16 md:py-24 bg-primary/10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">{t.corporate.title}</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-8 text-pretty">{t.corporate.description}</p>
        <a
          href="#iletisim"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition"
        >
          {t.corporate.cta}
        </a>
      </div>
    </section>
  )
}
