"use client"

import { X, Package, CheckCircle } from "lucide-react"
import Image from "next/image"
import type { BoxItem } from "@/lib/collections-data"
import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"

interface BoxDetailModalProps {
  box: BoxItem
  onClose: () => void
}

export function BoxDetailModal({ box, onClose }: BoxDetailModalProps) {
  const { locale } = useI18n()

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-card rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-background/80 rounded-full p-2 hover:bg-background transition-colors"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>

        {/* Image */}
        <div className="relative h-64 md:h-80">
          <Image
            src={box.image || "/placeholder.svg"}
            alt={box.name[locale]}
            fill
            className="object-cover rounded-t-2xl"
          />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{box.name[locale]}</h2>
          <p className="text-muted-foreground mb-6">{box.description[locale]}</p>

          {/* Features */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent" />
              {locale === "tr" ? "Özellikler" : "Features"}
            </h3>
            <ul className="space-y-2">
              {box.features[locale].map((feature, index) => (
                <li key={index} className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Contents */}
          <div className="mb-8">
            <h3 className="font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
              <Package className="w-5 h-5 text-accent" />
              {locale === "tr" ? "Kutu İçeriği" : "Box Contents"}
            </h3>
            <ul className="space-y-2">
              {box.contents[locale].map((content, index) => (
                <li key={index} className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  {content}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              <a
                href={`https://wa.me/905324459797?text=${encodeURIComponent(
                  locale === "tr"
                    ? `Merhaba, "${box.name.tr}" kutusu hakkında bilgi almak istiyorum.`
                    : `Hello, I would like to get information about the "${box.name.en}" box.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {locale === "tr" ? "WhatsApp ile İletişime Geç" : "Contact via WhatsApp"}
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="flex-1 border-accent text-accent hover:bg-accent/10 bg-transparent"
            >
              <a href="#iletisim" onClick={onClose}>
                {locale === "tr" ? "Teklif Al" : "Get Quote"}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
