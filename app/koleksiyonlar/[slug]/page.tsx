"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BoxCard } from "@/components/box-card"
import { BoxDetailModal } from "@/components/box-detail-modal"
import type { BoxItem } from "@/lib/collections-data"
import { notFound } from "next/navigation"
import { getCollectionBySlug } from "@/lib/collections-data"
import { CollectionPageClient } from "./collection-page-client"

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const collection = getCollectionBySlug(slug)

  if (!collection) {
    notFound()
  }

  return <CollectionPageClient collection={collection} />
}

// Client component that receives data from server component
function CollectionPageClientComponent({ collection }: { collection: any }) {
  const { locale } = useI18n()
  const [selectedBox, setSelectedBox] = useState<BoxItem | null>(null)

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-24">
        <div className="max-w-6xl mx-auto px-4 py-12">
          {/* Back button */}
          <Link
            href="/#koleksiyonlar"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            {locale === "tr" ? "Tüm Koleksiyonlar" : "All Collections"}
          </Link>

          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4 text-primary">{collection.icon}</div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{collection.name[locale]}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{collection.description[locale]}</p>
          </div>

          {/* Boxes Grid */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {collection.boxes.map((box) => (
              <BoxCard key={box.id} box={box} onClick={() => setSelectedBox(box)} />
            ))}
          </div>

          {/* Empty state */}
          {collection.boxes.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">
                {locale === "tr"
                  ? "Bu koleksiyona yakında kutular eklenecek."
                  : "Boxes will be added to this collection soon."}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />

      {/* Box Detail Modal */}
      {selectedBox && <BoxDetailModal box={selectedBox} onClose={() => setSelectedBox(null)} />}
    </>
  )
}
