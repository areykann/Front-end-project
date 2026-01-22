"use client"

import Image from "next/image"
import type { BoxItem } from "@/lib/collections-data"
import { useI18n } from "@/lib/i18n"

interface BoxCardProps {
  box: BoxItem
  onClick: () => void
}

export function BoxCard({ box, onClick }: BoxCardProps) {
  const { locale } = useI18n()

  return (
    <div
      onClick={onClick}
      className="bg-card rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={box.image || "/placeholder.svg"}
          alt={box.name[locale]}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg text-card-foreground mb-2">{box.name[locale]}</h3>
        <p className="text-sm text-muted-foreground">{box.description[locale]}</p>
        <div className="mt-4 text-accent font-medium text-sm">
          {locale === "tr" ? "Detayları Gör →" : "View Details →"}
        </div>
      </div>
    </div>
  )
}
