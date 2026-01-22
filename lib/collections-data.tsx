import { UserPlus, Moon, Sparkles, Heart, Trophy, Handshake, Star } from "lucide-react"
import type { ReactNode } from "react"

export interface BoxItem {
  id: string
  name: {
    tr: string
    en: string
  }
  description: {
    tr: string
    en: string
  }
  image: string
  features: {
    tr: string[]
    en: string[]
  }
  contents: {
    tr: string[]
    en: string[]
  }
}

export interface Collection {
  slug: string
  icon: ReactNode
  name: {
    tr: string
    en: string
  }
  description: {
    tr: string
    en: string
  }
  boxes: BoxItem[]
}

export const collections: Collection[] = [
  {
    slug: "hosgeldin",
    icon: <UserPlus className="w-12 h-12" />,
    name: {
      tr: "Şirketimize Hoşgeldin",
      en: "Welcome to Our Company",
    },
    description: {
      tr: "Yeni çalışanlarınıza hoş bir karşılama hediyesi.",
      en: "A warm welcome gift for your new employees.",
    },
    boxes: [
      {
        id: "hosgeldin-klasik",
        name: { tr: "Klasik Hoşgeldin Kutusu", en: "Classic Welcome Box" },
        description: {
          tr: "Yeni çalışanlarınız için temel hoşgeldin hediyesi.",
          en: "Essential welcome gift for your new employees.",
        },
        image: "/welcome-gift-box-with-notebook-and-pen.jpg",
        features: {
          tr: ["Özel tasarım kutu", "Logolu ambalaj", "Kişiselleştirilebilir kart"],
          en: ["Custom designed box", "Logo packaging", "Personalizable card"],
        },
        contents: {
          tr: ["Premium defter", "Metal kalem seti", "Çikolata", "Hoşgeldin kartı"],
          en: ["Premium notebook", "Metal pen set", "Chocolate", "Welcome card"],
        },
      },
      {
        id: "hosgeldin-premium",
        name: { tr: "Premium Hoşgeldin Kutusu", en: "Premium Welcome Box" },
        description: {
          tr: "Üst düzey pozisyonlar için özel premium kutu.",
          en: "Special premium box for senior positions.",
        },
        image: "/luxury-welcome-gift-box-with-tech-accessories.jpg",
        features: {
          tr: ["Ahşap özel kutu", "VIP ambalaj", "El yazısı kart"],
          en: ["Wooden special box", "VIP packaging", "Handwritten card"],
        },
        contents: {
          tr: ["Deri defter", "Parker kalem", "Kablosuz şarj cihazı", "Premium çikolata", "Hoşgeldin kartı"],
          en: ["Leather notebook", "Parker pen", "Wireless charger", "Premium chocolate", "Welcome card"],
        },
      },
      {
        id: "hosgeldin-teknoloji",
        name: { tr: "Teknoloji Hoşgeldin Kutusu", en: "Tech Welcome Box" },
        description: {
          tr: "Teknoloji odaklı şirketler için modern hediye.",
          en: "Modern gift for technology-focused companies.",
        },
        image: "/tech-welcome-gift-box-with-gadgets.jpg",
        features: {
          tr: ["Modern tasarım kutu", "Teknoloji temalı", "USB bellek dahil"],
          en: ["Modern design box", "Tech themed", "USB drive included"],
        },
        contents: {
          tr: ["Bluetooth kulaklık", "Powerbank", "USB bellek", "Teknoloji sticker seti"],
          en: ["Bluetooth earphones", "Powerbank", "USB drive", "Tech sticker set"],
        },
      },
    ],
  },
  {
    slug: "bayram",
    icon: <Moon className="w-12 h-12" />,
    name: {
      tr: "Bayram Kutuları",
      en: "Holiday Boxes",
    },
    description: {
      tr: "Bayram dönemleri için özel hazırlanmış temalar.",
      en: "Specially prepared themes for holiday seasons.",
    },
    boxes: [
      {
        id: "bayram-klasik",
        name: { tr: "Klasik Bayram Kutusu", en: "Classic Holiday Box" },
        description: {
          tr: "Geleneksel bayram lezzetleri ile dolu kutu.",
          en: "Box filled with traditional holiday flavors.",
        },
        image: "/traditional-holiday-gift-box-with-sweets.jpg",
        features: {
          tr: ["Geleneksel tasarım", "Bayram temalı ambalaj", "Tebrik kartı"],
          en: ["Traditional design", "Holiday themed packaging", "Greeting card"],
        },
        contents: {
          tr: ["Türk lokumu", "Baklava", "Şekerleme", "Özel çay", "Bayram kartı"],
          en: ["Turkish delight", "Baklava", "Candy", "Special tea", "Holiday card"],
        },
      },
      {
        id: "bayram-premium",
        name: { tr: "Premium Bayram Kutusu", en: "Premium Holiday Box" },
        description: {
          tr: "Özel müşteriler için lüks bayram hediyesi.",
          en: "Luxury holiday gift for special clients.",
        },
        image: "/luxury-holiday-gift-box-gold-themed.jpg",
        features: {
          tr: ["Lüks ahşap kutu", "Altın detaylar", "VIP sunum"],
          en: ["Luxury wooden box", "Gold details", "VIP presentation"],
        },
        contents: {
          tr: ["Premium baklava", "Antep fıstığı", "Özel hurma", "Türk kahvesi seti", "El yapımı çikolata"],
          en: ["Premium baklava", "Pistachios", "Special dates", "Turkish coffee set", "Handmade chocolate"],
        },
      },
      {
        id: "bayram-kahve",
        name: { tr: "Kahve Severler Bayram Kutusu", en: "Coffee Lovers Holiday Box" },
        description: {
          tr: "Kahve tutkunları için özel bayram hediyesi.",
          en: "Special holiday gift for coffee enthusiasts.",
        },
        image: "/holiday-gift-box-with-coffee-and-sweets.jpg",
        features: {
          tr: ["Kahve temalı tasarım", "Aromatik deneyim", "Özel fincan dahil"],
          en: ["Coffee themed design", "Aromatic experience", "Special cup included"],
        },
        contents: {
          tr: ["Türk kahvesi", "Filtre kahve", "Kahve fincanı", "Çikolatalı lokum", "Bayram kartı"],
          en: ["Turkish coffee", "Filter coffee", "Coffee cup", "Chocolate Turkish delight", "Holiday card"],
        },
      },
    ],
  },
  {
    slug: "yilbasi",
    icon: <Sparkles className="w-12 h-12" />,
    name: {
      tr: "Yılbaşı Kutuları",
      en: "New Year Boxes",
    },
    description: {
      tr: "Yeni yıl ruhunu yansıtan özenli kutular.",
      en: "Carefully crafted boxes reflecting the new year spirit.",
    },
    boxes: [
      {
        id: "yilbasi-klasik",
        name: { tr: "Klasik Yılbaşı Kutusu", en: "Classic New Year Box" },
        description: {
          tr: "Yeni yıl kutlamaları için klasik hediye.",
          en: "Classic gift for new year celebrations.",
        },
        image: "/new-year-gift-box-with-decorations.jpg",
        features: {
          tr: ["Yılbaşı temalı kutu", "Şık ambalaj", "Kutlama kartı"],
          en: ["New year themed box", "Elegant packaging", "Celebration card"],
        },
        contents: {
          tr: ["Premium çikolata", "Mum", "Yılbaşı süsü", "Şampanya şekeri", "Kutlama kartı"],
          en: ["Premium chocolate", "Candle", "New year ornament", "Champagne candy", "Celebration card"],
        },
      },
      {
        id: "yilbasi-cozy",
        name: { tr: "Sıcak Yılbaşı Kutusu", en: "Cozy New Year Box" },
        description: {
          tr: "Evde sıcak bir yılbaşı için hazırlanmış kutu.",
          en: "Box prepared for a warm new year at home.",
        },
        image: "/cozy-new-year-gift-box-with-blanket-and-mug.jpg",
        features: {
          tr: ["Sıcak konsept", "Rahatlatıcı içerik", "Kişisel kullanım"],
          en: ["Warm concept", "Relaxing content", "Personal use"],
        },
        contents: {
          tr: ["Soft battaniye", "Seramik kupa", "Sıcak çikolata", "Marshmallow", "Kokulu mum"],
          en: ["Soft blanket", "Ceramic mug", "Hot chocolate", "Marshmallow", "Scented candle"],
        },
      },
    ],
  },
  {
    slug: "kadinlar-gunu",
    icon: <Heart className="w-12 h-12" />,
    name: {
      tr: "Kadınlar Günü Kutuları",
      en: "Women's Day Boxes",
    },
    description: {
      tr: "Kadın çalışanlara özel zarif kutular.",
      en: "Elegant boxes specially for female employees.",
    },
    boxes: [
      {
        id: "kadinlar-gunu-elegant",
        name: { tr: "Elegant Kadınlar Günü Kutusu", en: "Elegant Women's Day Box" },
        description: {
          tr: "Zarif ve şık bir 8 Mart hediyesi.",
          en: "An elegant and stylish March 8 gift.",
        },
        image: "/elegant-womens-day-gift-box-with-flowers.jpg",
        features: {
          tr: ["Zarif pembe kutu", "Çiçek detayları", "Özel tebrik kartı"],
          en: ["Elegant pink box", "Flower details", "Special greeting card"],
        },
        contents: {
          tr: ["Parfüm", "El kremi", "Çikolata", "Kuru çiçek buketi", "Tebrik kartı"],
          en: ["Perfume", "Hand cream", "Chocolate", "Dried flower bouquet", "Greeting card"],
        },
      },
      {
        id: "kadinlar-gunu-spa",
        name: { tr: "Spa & Wellness Kutusu", en: "Spa & Wellness Box" },
        description: {
          tr: "Rahatlama ve kendine zaman ayırma hediyesi.",
          en: "A gift for relaxation and self-care.",
        },
        image: "/spa-wellness-gift-box-with-bath-products.jpg",
        features: {
          tr: ["Wellness konsepti", "Doğal ürünler", "Lüks sunum"],
          en: ["Wellness concept", "Natural products", "Luxury presentation"],
        },
        contents: {
          tr: ["Banyo tuzu", "Vücut losyonu", "Yüz maskesi", "Aromaterapi yağı", "Göz maskesi"],
          en: ["Bath salt", "Body lotion", "Face mask", "Aromatherapy oil", "Eye mask"],
        },
      },
    ],
  },
  {
    slug: "hedefe-ulastiniz",
    icon: <Trophy className="w-12 h-12" />,
    name: {
      tr: "Hedefe Ulaştınız",
      en: "You Reached Your Goal",
    },
    description: {
      tr: "Başarılara özel kutlamalar için mükemmel.",
      en: "Perfect for celebrating achievements.",
    },
    boxes: [
      {
        id: "basari-klasik",
        name: { tr: "Başarı Kutlama Kutusu", en: "Achievement Celebration Box" },
        description: {
          tr: "Hedeflerine ulaşan ekip üyeleri için özel.",
          en: "Special for team members who reached their goals.",
        },
        image: "/achievement-celebration-gift-box-with-trophy.jpg",
        features: {
          tr: ["Kutlama temalı", "Motivasyon içerikli", "Takım ruhu"],
          en: ["Celebration themed", "Motivational content", "Team spirit"],
        },
        contents: {
          tr: ["Mini kupa", "Başarı sertifikası", "Premium çikolata", "Şampanya şekeri", "Kutlama kartı"],
          en: ["Mini trophy", "Achievement certificate", "Premium chocolate", "Champagne candy", "Celebration card"],
        },
      },
      {
        id: "basari-premium",
        name: { tr: "Premium Başarı Kutusu", en: "Premium Achievement Box" },
        description: {
          tr: "Büyük başarılar için özel premium hediye.",
          en: "Special premium gift for great achievements.",
        },
        image: "/luxury-achievement-gift-box-gold.jpg",
        features: {
          tr: ["Lüks sunum", "Altın detaylar", "Kişiselleştirilebilir"],
          en: ["Luxury presentation", "Gold details", "Customizable"],
        },
        contents: {
          tr: ["Kristal kupa", "Deri cüzdan", "Premium kalem", "Özel çikolata seti", "El yazısı tebrik"],
          en: ["Crystal trophy", "Leather wallet", "Premium pen", "Special chocolate set", "Handwritten greeting"],
        },
      },
    ],
  },
  {
    slug: "is-birligi",
    icon: <Handshake className="w-12 h-12" />,
    name: {
      tr: "İş Birliğinizden Memnunuz",
      en: "Happy with Our Partnership",
    },
    description: {
      tr: "Partnerlerinize şık bir teşekkür hediyesi.",
      en: "A stylish thank you gift for your partners.",
    },
    boxes: [
      {
        id: "isbirligi-tesekkur",
        name: { tr: "Teşekkür Kutusu", en: "Thank You Box" },
        description: {
          tr: "İş ortaklarınıza minnettarlığınızı gösterin.",
          en: "Show your gratitude to your business partners.",
        },
        image: "/business-thank-you-gift-box-elegant.jpg",
        features: {
          tr: ["Profesyonel sunum", "Kurumsal tasarım", "Logolu ambalaj"],
          en: ["Professional presentation", "Corporate design", "Logo packaging"],
        },
        contents: {
          tr: ["Premium kahve seti", "El yapımı çikolata", "Deri kartvizitlik", "Teşekkür kartı"],
          en: ["Premium coffee set", "Handmade chocolate", "Leather card holder", "Thank you card"],
        },
      },
    ],
  },
  {
    slug: "ozel-tasarim",
    icon: <Star className="w-12 h-12" />,
    name: {
      tr: "Özel Tasarım Kutular",
      en: "Custom Design Boxes",
    },
    description: {
      tr: "Kendinize veya markanıza özel tasarımlar.",
      en: "Custom designs for you or your brand.",
    },
    boxes: [
      {
        id: "ozel-kurumsal",
        name: { tr: "Kurumsal Özel Tasarım", en: "Corporate Custom Design" },
        description: {
          tr: "Markanıza özel tamamen kişiselleştirilmiş kutu.",
          en: "Fully customized box for your brand.",
        },
        image: "/custom-corporate-gift-box-branded.jpg",
        features: {
          tr: ["Tam kişiselleştirme", "Marka renkleri", "Özel üretim"],
          en: ["Full customization", "Brand colors", "Custom production"],
        },
        contents: {
          tr: ["İçerik tamamen size özel belirlenir", "Minimum 50 adet sipariş"],
          en: ["Content is fully determined by you", "Minimum 50 pieces order"],
        },
      },
      {
        id: "ozel-bireysel",
        name: { tr: "Bireysel Özel Tasarım", en: "Individual Custom Design" },
        description: {
          tr: "Sevdiklerinize özel kişisel kutu tasarlayın.",
          en: "Design a personal box for your loved ones.",
        },
        image: "/personalized-gift-box-custom.jpg",
        features: {
          tr: ["Kişisel dokunuş", "Fotoğraf ekleme", "El yazısı mesaj"],
          en: ["Personal touch", "Photo addition", "Handwritten message"],
        },
        contents: {
          tr: ["Seçtiğiniz ürünler", "Kişisel fotoğraf", "Özel mesaj kartı"],
          en: ["Products of your choice", "Personal photo", "Custom message card"],
        },
      },
    ],
  },
]

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug)
}

export function getBoxById(collectionSlug: string, boxId: string): BoxItem | undefined {
  const collection = getCollectionBySlug(collectionSlug)
  return collection?.boxes.find((b) => b.id === boxId)
}
