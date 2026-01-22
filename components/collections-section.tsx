"use client"

import { useI18n } from "@/lib/i18n"
import { CollectionCard } from "@/components/collection-card"
import { collections } from "@/lib/collections-data"

export function CollectionsSection() {
  const { t, locale } = useI18n()

  return (
    <section id="koleksiyonlar" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-foreground">{t.collections.title}</h2>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.slug}
              slug={collection.slug}
              icon={collection.icon}
              title={collection.name[locale]}
              description={collection.description[locale]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
