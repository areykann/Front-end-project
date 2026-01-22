"use client"

import Link from "next/link"
import { useI18n } from "@/lib/i18n"

export function DesignSection() {
  const { t } = useI18n()

  return (
    <section id="tasarla" className="py-16 md:py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">{t.design.title}</h2>
        <p className="text-muted-foreground mb-8 text-pretty">{t.design.description}</p>
        <Link
          href="/tasarla"
          className="inline-block bg-foreground text-background px-6 py-3 rounded-full font-medium hover:bg-foreground/90 transition"
        >
          {t.design.cta}
        </Link>
      </div>
    </section>
  )
}
