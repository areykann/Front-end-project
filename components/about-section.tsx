"use client"

import { useI18n } from "@/lib/i18n"

export function AboutSection() {
  const { t } = useI18n()

  return (
    <section id="hakkimizda" className="py-16 md:py-24 bg-primary/10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">{t.about.title}</h2>
        <p className="text-muted-foreground leading-relaxed text-pretty">{t.about.description}</p>
      </div>
    </section>
  )
}
