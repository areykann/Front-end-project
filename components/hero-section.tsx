"use client"

import { useI18n } from "@/lib/i18n"

export function HeroSection() {
  const { t } = useI18n()

  return (
    <section id="home" className="pt-16 bg-background text-center">
      {/* Arkaplan resmi buraya eklendi */}
      <div 
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/anasayfa-arkaplan.png')" }}
      >
        {/* Yazıların okunması için hafif bir katman (isteğe bağlı) */}
        <div className="absolute inset-0 bg-white/40"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 md:py-32">
          {/* Altyazı - Kurumsal Altın Rengi: #ad8c47 */}
          <p className="text-[#ad8c47] font-medium mb-4 tracking-wide">
            {t.hero.subtitle}
          </p>
          
          {/* Başlık - Kurumsal Lacivert: #1F3555 */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#1F3555] text-balance">
            {t.hero.title}
          </h1>
          
          <p className="text-lg md:text-xl text-slate-700 mb-10 max-w-2xl mx-auto text-pretty">
            {t.hero.description}
          </p>
          
          <a
            href="#koleksiyonlar"
            className="inline-block bg-[#1F3555] text-white px-8 py-4 rounded-full font-medium hover:bg-[#3E597B] transition shadow-lg"
          >
            {t.hero.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
