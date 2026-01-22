"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type Locale = "tr" | "en"

const translations = {
  tr: {
    // Navbar
    nav: {
      collections: "Kutu Koleksiyonları",
      corporate: "Kurumsal Çözümler",
      design: "Kendi Kutunu Tasarla",
      about: "Hakkımızda",
      contact: "İletişim",
      getQuote: "Teklif Al",
    },
    // Hero
    hero: {
      title: "Anlamlı Kutular, Özel Anlar İçin...",
      subtitle: "Kutudan Mutluluk Çıksın",
      description:
        "Şirketinizin çalışanlarına veya müşterilerine özel, özenle tasarlanmış kurumsal hediye kutuları hazırlıyoruz.",
      cta: "Kutu Koleksiyonlarını Keşfet",
    },
    // Collections
    collections: {
      title: "Kutu Koleksiyonlarımız",
      items: {
        welcome: {
          title: "Şirketimize Hoşgeldin",
          description: "Yeni çalışanlarınıza hoş bir karşılama hediyesi.",
        },
        holiday: {
          title: "Bayram Kutuları",
          description: "Bayram dönemleri için özel hazırlanmış temalar.",
        },
        newYear: {
          title: "Yılbaşı Kutuları",
          description: "Yeni yıl ruhunu yansıtan özenli kutular.",
        },
        womensDay: {
          title: "Kadınlar Günü Kutuları",
          description: "Kadın çalışanlara özel zarif kutular.",
        },
        achievement: {
          title: "Hedefe Ulaştınız",
          description: "Başarılara özel kutlamalar için mükemmel.",
        },
        partnership: {
          title: "İş Birliğinizden Memnunuz",
          description: "Partnerlerinize şık bir teşekkür hediyesi.",
        },
        custom: {
          title: "Özel Tasarım Kutular",
          description: "Kendinize veya markanıza özel tasarımlar.",
        },
      },
    },
    // Corporate
    corporate: {
      title: "Kurumsal Çözümler",
      description:
        "İşte Kutu, markanızın kimliğine uygun şekilde logolu, renk temalı ve toplu sipariş çözümleri sunar. Tamamen kurumsal kimliğinize göre özelleştirilebilir tasarımlar.",
      features: [
        "Tamamen kurumsal kimliğinize göre özelleştirilebilir tasarımlar",
        "Yerli üreticilerden seçilmiş, premium içerikler",
        "Türkiye geneline hızlı ve güvenilir teslimat",
        "İhtiyacınıza özel, birebir proje desteği",
      ],
      cta: "Kurumsal Teklif Al",
    },
    // Design
    design: {
      title: "Kendi Kutunu Tasarla",
      description: "Kahve, mum, defter, kalem, çikolata... Seçimini yap, biz senin için özenle kutulayıp gönderelim.",
      cta: "Kutunu Oluşturmaya Başla",
    },
    // Box Designer
    boxDesigner: {
      title: "Kendi Kutunu Tasarla",
      subtitle: "İstediğin ürünleri seç, hayalindeki kutuyu oluştur",
      categories: {
        all: "Tümü",
        drinks: "İçecekler",
        sweets: "Tatlılar",
        stationery: "Kırtasiye",
        selfcare: "Kişisel Bakım",
        accessories: "Aksesuarlar",
      },
      products: {
        coffee: { name: "Özel Harman Kahve", category: "drinks" },
        tea: { name: "Bitki Çayı Seti", category: "drinks" },
        hotChocolate: { name: "Sıcak Çikolata", category: "drinks" },
        chocolate: { name: "El Yapımı Çikolata", category: "sweets" },
        cookies: { name: "Butik Kurabiye", category: "sweets" },
        honey: { name: "Organik Bal", category: "sweets" },
        turkishDelight: { name: "Lokum", category: "sweets" },
        notebook: { name: "Deri Defter", category: "stationery" },
        pen: { name: "Lüks Kalem", category: "stationery" },
        pencilCase: { name: "Kalem Kutusu", category: "stationery" },
        candle: { name: "Aromatik Mum", category: "selfcare" },
        soap: { name: "El Yapımı Sabun", category: "selfcare" },
        lipBalm: { name: "Dudak Nemlendiricisi", category: "selfcare" },
        scarf: { name: "İpek Fular", category: "accessories" },
        keychain: { name: "Özel Anahtarlık", category: "accessories" },
        coaster: { name: "Bardak Altlığı Seti", category: "accessories" },
      },
      variants: {
        // Coffee
        turkish: "Türk Kahvesi",
        filter: "Filtre Kahve",
        espresso: "Espresso",
        // Tea
        green: "Yeşil Çay",
        black: "Siyah Çay",
        herbal: "Bitki Çayı",
        fruit: "Meyve Çayı",
        // Hot Chocolate
        classic: "Klasik",
        dark: "Bitter",
        white: "Beyaz",
        // Chocolate
        milk: "Sütlü Çikolata",
        mixed: "Karışık",
        // Cookies
        chocolateCookie: "Çikolatalı",
        butter: "Tereyağlı",
        oat: "Yulaf",
        // Honey
        flower: "Çiçek Balı",
        pine: "Çam Balı",
        chestnut: "Kestane Balı",
        // Turkish Delight
        pistachio: "Antep Fıstıklı",
        rose: "Gül Lokumu",
        chocolateDelight: "Çikolatalı Lokum",
        pomegranate: "Narlı Lokum",
        mixedDelight: "Karışık Lokum",
        // Notebook
        a5: "A5 Boyut",
        a6: "A6 Boyut",
        b5: "B5 Boyut",
        // Pen
        ballpoint: "Tükenmez Kalem",
        rollerball: "Roller Kalem",
        fountain: "Dolma Kalem",
        // Pencil Case
        leather: "Deri",
        fabric: "Kumaş",
        // Candle
        vanilla: "Vanilya",
        lavender: "Lavanta",
        sandalwood: "Sandal Ağacı",
        citrus: "Narenciye",
        // Soap
        lavenderSoap: "Lavanta",
        olive: "Zeytinyağlı",
        goatMilk: "Keçi Sütlü",
        // Lip Balm
        cherry: "Kiraz",
        vanillaLip: "Vanilya",
        honeyLip: "Ballı",
        // Scarf
        silk: "İpek",
        cotton: "Pamuk",
        cashmere: "Kaşmir",
        // Keychain
        gold: "Altın",
        silver: "Gümüş",
        leatherKeychain: "Deri",
        // Coaster
        marble: "Mermer",
        wood: "Ahşap",
        cork: "Mantar",
      },
      selectVariant: "Seçenek seçin",
      yourBox: "Senin Kutun",
      emptyBox: "Kutun şu an boş. Ürün eklemek için soldaki listeden seç.",
      itemCount: "ürün",
      clearBox: "Kutuyu Temizle",
      contactInfo: "İletişim Bilgilerin",
      name: "Ad Soyad",
      email: "E-posta",
      phone: "Telefon",
      notes: "Notlar (isteğe bağlı)",
      notesPlaceholder: "Özel isteklerinizi buraya yazabilirsiniz...",
      sendRequest: "Teklif İste",
      sending: "Gönderiliyor...",
      successTitle: "Talebiniz Alındı!",
      successMessage: "En kısa sürede sizinle iletişime geçeceğiz.",
      backToHome: "Ana Sayfaya Dön",
      createAnother: "Yeni Kutu Oluştur",
      minItems: "En az 3 ürün seçmelisiniz",
      addToBox: "Kutuya Ekle",
      removeFromBox: "Kutundan Çıkar",
    },
    // About
    about: {
      title: "Hakkımızda",
      description:
        "İşte Kutu, hediyeyi bir deneyime dönüştürme fikriyle yola çıktı. Her kutuda zarafet, düşünce ve kişiselleştirme ön planda. Butik yaklaşımımızla hem bireysel hem de kurumsal müşterilerimize özel çözümler sunuyoruz.",
    },
    // Contact
    contact: {
      title: "İletişim",
      description: "Teklif almak veya sorularınız için bize ulaşın.",
      name: "Ad Soyad",
      email: "E-posta",
      phone: "Telefon",
      company: "Şirket Adı",
      message: "Mesajınız",
      send: "Gönder",
      info: {
        email: "info@istekutu.com",
        phone: "0532 445 97 97",
        address: "Sahrayıcedid Mahallesi Şemsettin Günaltay cad. Servet Apt. No: 252/A Kadıköy Istanbul, Turkey",
        website: "www.istekutu.com",
      },
    },
    // Footer
    footer: {
      rights: "Tüm hakları saklıdır.",
      tagline: "Anlamlı kutular, özel anlar için...",
      quickLinks: "Hızlı Bağlantılar",
    },
  },
  en: {
    // Navbar
    nav: {
      collections: "Box Collections",
      corporate: "Corporate Solutions",
      design: "Design Your Box",
      about: "About Us",
      contact: "Contact",
      getQuote: "Get Quote",
    },
    // Hero
    hero: {
      title: "Meaningful Boxes for Special Moments...",
      subtitle: "Let Happiness Come Out of the Box",
      description: "We prepare specially designed corporate gift boxes for your company's employees or customers.",
      cta: "Explore Box Collections",
    },
    // Collections
    collections: {
      title: "Our Box Collections",
      items: {
        welcome: {
          title: "Welcome to Our Company",
          description: "A warm welcome gift for your new employees.",
        },
        holiday: {
          title: "Holiday Boxes",
          description: "Specially prepared themes for holiday seasons.",
        },
        newYear: {
          title: "New Year Boxes",
          description: "Carefully crafted boxes reflecting the new year spirit.",
        },
        womensDay: {
          title: "Women's Day Boxes",
          description: "Elegant boxes specially for female employees.",
        },
        achievement: {
          title: "You Reached Your Goal",
          description: "Perfect for celebrating achievements.",
        },
        partnership: {
          title: "Happy with Our Partnership",
          description: "A stylish thank you gift for your partners.",
        },
        custom: {
          title: "Custom Design Boxes",
          description: "Custom designs for you or your brand.",
        },
      },
    },
    // Corporate
    corporate: {
      title: "Corporate Solutions",
      description:
        "İşte Kutu offers logo-branded, color-themed, and bulk order solutions tailored to your brand identity. Fully customizable designs according to your corporate identity.",
      features: [
        "Fully customizable designs according to your corporate identity",
        "Premium content selected from local producers",
        "Fast and reliable delivery throughout Turkey",
        "One-on-one project support tailored to your needs",
      ],
      cta: "Get Corporate Quote",
    },
    // Design
    design: {
      title: "Design Your Own Box",
      description:
        "Coffee, candles, notebooks, pens, chocolates... Make your selection, and we'll carefully pack and ship it for you.",
      cta: "Start Creating Your Box",
    },
    // Box Designer
    boxDesigner: {
      title: "Design Your Own Box",
      subtitle: "Select the products you want and create your dream box",
      categories: {
        all: "All",
        drinks: "Drinks",
        sweets: "Sweets",
        stationery: "Stationery",
        selfcare: "Self Care",
        accessories: "Accessories",
      },
      products: {
        coffee: { name: "Special Blend Coffee", category: "drinks" },
        tea: { name: "Herbal Tea Set", category: "drinks" },
        hotChocolate: { name: "Hot Chocolate", category: "drinks" },
        chocolate: { name: "Handmade Chocolate", category: "sweets" },
        cookies: { name: "Boutique Cookies", category: "sweets" },
        honey: { name: "Organic Honey", category: "sweets" },
        turkishDelight: { name: "Turkish Delight", category: "sweets" },
        notebook: { name: "Leather Notebook", category: "stationery" },
        pen: { name: "Luxury Pen", category: "stationery" },
        pencilCase: { name: "Pencil Case", category: "stationery" },
        candle: { name: "Aromatic Candle", category: "selfcare" },
        soap: { name: "Handmade Soap", category: "selfcare" },
        lipBalm: { name: "Lip Balm", category: "selfcare" },
        scarf: { name: "Silk Scarf", category: "accessories" },
        keychain: { name: "Custom Keychain", category: "accessories" },
        coaster: { name: "Coaster Set", category: "accessories" },
      },
      variants: {
        // Coffee
        turkish: "Turkish Coffee",
        filter: "Filter Coffee",
        espresso: "Espresso",
        // Tea
        green: "Green Tea",
        black: "Black Tea",
        herbal: "Herbal Tea",
        fruit: "Fruit Tea",
        // Hot Chocolate
        classic: "Classic",
        dark: "Dark",
        white: "White",
        // Chocolate
        milk: "Milk Chocolate",
        mixed: "Mixed",
        // Cookies
        chocolateCookie: "Chocolate",
        butter: "Butter",
        oat: "Oat",
        // Honey
        flower: "Flower Honey",
        pine: "Pine Honey",
        chestnut: "Chestnut Honey",
        // Turkish Delight
        pistachio: "Pistachio",
        rose: "Rose",
        chocolateDelight: "Chocolate",
        pomegranate: "Pomegranate",
        mixedDelight: "Mixed",
        // Notebook
        a5: "A5 Size",
        a6: "A6 Size",
        b5: "B5 Size",
        // Pen
        ballpoint: "Ballpoint Pen",
        rollerball: "Rollerball Pen",
        fountain: "Fountain Pen",
        // Pencil Case
        leather: "Leather",
        fabric: "Fabric",
        // Candle
        vanilla: "Vanilla",
        lavender: "Lavender",
        sandalwood: "Sandalwood",
        citrus: "Citrus",
        // Soap
        lavenderSoap: "Lavender",
        olive: "Olive Oil",
        goatMilk: "Goat Milk",
        // Lip Balm
        cherry: "Cherry",
        vanillaLip: "Vanilla",
        honeyLip: "Honey",
        // Scarf
        silk: "Silk",
        cotton: "Cotton",
        cashmere: "Cashmere",
        // Keychain
        gold: "Gold",
        silver: "Silver",
        leatherKeychain: "Leather",
        // Coaster
        marble: "Marble",
        wood: "Wood",
        cork: "Cork",
      },
      selectVariant: "Select option",
      yourBox: "Your Box",
      emptyBox: "Your box is empty. Select products from the list on the left.",
      itemCount: "items",
      clearBox: "Clear Box",
      contactInfo: "Your Contact Info",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      notes: "Notes (optional)",
      notesPlaceholder: "You can write your special requests here...",
      sendRequest: "Request Quote",
      sending: "Sending...",
      successTitle: "Request Received!",
      successMessage: "We will contact you as soon as possible.",
      backToHome: "Back to Home",
      createAnother: "Create Another Box",
      minItems: "You must select at least 3 products",
      addToBox: "Add to Box",
      removeFromBox: "Remove from Box",
    },
    // About
    about: {
      title: "About Us",
      description:
        "İşte Kutu was founded with the idea of transforming gifts into experiences. Elegance, thoughtfulness, and personalization are at the forefront of every box. With our boutique approach, we offer special solutions to both individual and corporate customers.",
    },
    // Contact
    contact: {
      title: "Contact",
      description: "Reach out to us for quotes or questions.",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      company: "Company Name",
      message: "Your Message",
      send: "Send",
      info: {
        email: "info@istekutu.com",
        phone: "0532 445 97 97",
        address: "Sahrayıcedid Mahallesi Şemsettin Günaltay cad. Servet Apt. No: 252/A Kadıköy Istanbul, Turkey",
        website: "www.istekutu.com",
      },
    },
    // Footer
    footer: {
      rights: "All rights reserved.",
      tagline: "Meaningful boxes for special moments...",
      quickLinks: "Quick Links",
    },
  },
}

type Translations = typeof translations.tr

interface I18nContextType {
  locale: Locale
  t: Translations
  setLocale: (locale: Locale) => void
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("tr")

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
  }, [])

  const t = translations[locale]

  return <I18nContext.Provider value={{ locale, t, setLocale }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
