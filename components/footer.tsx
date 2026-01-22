"use client"

import { useI18n } from "@/lib/i18n"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="flex flex-col items-center md:items-start">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-4"
            >
              {/* Outer circle */}
              <circle cx="60" cy="60" r="58" stroke="#F5EFE6" strokeWidth="2" fill="none" />

              {/* Box base */}
              <rect x="35" y="65" width="50" height="25" fill="#F5EFE6" rx="2" />

              {/* Box lid */}
              <rect x="32" y="58" width="56" height="10" fill="#F5EFE6" rx="2" />

              {/* Ribbon vertical */}
              <rect x="56" y="58" width="8" height="32" fill="#ad8c47" />

              {/* Ribbon bow left */}
              <ellipse cx="48" cy="55" rx="10" ry="8" fill="#ad8c47" />

              {/* Ribbon bow right */}
              <ellipse cx="72" cy="55" rx="10" ry="8" fill="#ad8c47" />

              {/* Ribbon center */}
              <circle cx="60" cy="55" r="5" fill="#ad8c47" />

              {/* Stars and confetti */}
              <polygon points="60,20 62,26 68,26 63,30 65,36 60,32 55,36 57,30 52,26 58,26" fill="#F5EFE6" />
              <polygon points="42,28 43,32 47,32 44,34 45,38 42,36 39,38 40,34 37,32 41,32" fill="#F5EFE6" />
              <polygon points="78,28 79,32 83,32 80,34 81,38 78,36 75,38 76,34 73,32 77,32" fill="#F5EFE6" />

              {/* Small dots */}
              <circle cx="50" cy="38" r="2" fill="#ad8c47" />
              <circle cx="70" cy="38" r="2" fill="#ad8c47" />
              <circle cx="55" cy="44" r="1.5" fill="#ad8c47" />
              <circle cx="65" cy="44" r="1.5" fill="#ad8c47" />

              {/* Text "İşte Kutu" */}
              <text
                x="60"
                y="105"
                textAnchor="middle"
                fill="#F5EFE6"
                fontFamily="Roboto, sans-serif"
                fontSize="14"
                fontWeight="bold"
              >
                İşte Kutu
              </text>
            </svg>
            <p className="text-primary-foreground/70 italic text-center md:text-left">{t.footer.tagline}</p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4 text-accent">{t.footer.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <a href="#koleksiyonlar" className="text-primary-foreground/70 hover:text-accent transition">
                  {t.nav.collections}
                </a>
              </li>
              <li>
                <a href="#kurumsal" className="text-primary-foreground/70 hover:text-accent transition">
                  {t.nav.corporate}
                </a>
              </li>
              <li>
                <a href="#tasarla" className="text-primary-foreground/70 hover:text-accent transition">
                  {t.nav.design}
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="text-primary-foreground/70 hover:text-accent transition">
                  {t.nav.about}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4 text-accent">{t.nav.contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4 text-accent" />
                <a
                  href={`mailto:${t.contact.info.email}`}
                  className="text-primary-foreground/70 hover:text-accent transition"
                >
                  {t.contact.info.email}
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-4 h-4 text-accent" />
                <a
                  href={`tel:${t.contact.info.phone.replace(/\s/g, "")}`}
                  className="text-primary-foreground/70 hover:text-accent transition"
                >
                  {t.contact.info.phone}
                </a>
              </li>
              <li className="flex items-start justify-center md:justify-start gap-2">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 text-sm">{t.contact.info.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-6 text-center">
          <p className="text-primary-foreground/60">
            &copy; {new Date().getFullYear()} İşte Kutu. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
