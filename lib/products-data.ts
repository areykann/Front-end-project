export type ProductCategory = "drinks" | "sweets" | "stationery" | "selfcare" | "accessories"

export interface ProductVariant {
  id: string
  nameKey: string // translation key
}

export interface Product {
  id: string
  category: ProductCategory
  image: string
  variants?: ProductVariant[] // optional variants
}

export const products: Product[] = [
  {
    id: "coffee",
    category: "drinks",
    image: "/special-blend-coffee-package.jpg",
    variants: [
      { id: "turkish", nameKey: "turkish" },
      { id: "filter", nameKey: "filter" },
      { id: "espresso", nameKey: "espresso" },
    ],
  },
  {
    id: "tea",
    category: "drinks",
    image: "/herbal-tea-set-box.jpg",
    variants: [
      { id: "green", nameKey: "green" },
      { id: "black", nameKey: "black" },
      { id: "herbal", nameKey: "herbal" },
      { id: "fruit", nameKey: "fruit" },
    ],
  },
  {
    id: "hotChocolate",
    category: "drinks",
    image: "/hot-chocolate-premium-package.jpg",
    variants: [
      { id: "classic", nameKey: "classic" },
      { id: "dark", nameKey: "dark" },
      { id: "white", nameKey: "white" },
    ],
  },
  {
    id: "chocolate",
    category: "sweets",
    image: "/handmade-artisan-chocolate-box.jpg",
    variants: [
      { id: "milk", nameKey: "milk" },
      { id: "dark", nameKey: "dark" },
      { id: "white", nameKey: "white" },
      { id: "mixed", nameKey: "mixed" },
    ],
  },
  {
    id: "cookies",
    category: "sweets",
    image: "/boutique-cookies-in-box.jpg",
    variants: [
      { id: "chocolate", nameKey: "chocolateCookie" },
      { id: "butter", nameKey: "butter" },
      { id: "oat", nameKey: "oat" },
    ],
  },
  {
    id: "honey",
    category: "sweets",
    image: "/organic-honey-jar-premium.jpg",
    variants: [
      { id: "flower", nameKey: "flower" },
      { id: "pine", nameKey: "pine" },
      { id: "chestnut", nameKey: "chestnut" },
    ],
  },
  {
    id: "turkishDelight",
    category: "sweets",
    image: "/turkish-delight-lokum-box.jpg",
    variants: [
      { id: "pistachio", nameKey: "pistachio" },
      { id: "rose", nameKey: "rose" },
      { id: "chocolate", nameKey: "chocolateDelight" },
      { id: "pomegranate", nameKey: "pomegranate" },
      { id: "mixed", nameKey: "mixedDelight" },
    ],
  },
  {
    id: "notebook",
    category: "stationery",
    image: "/leather-notebook-premium.jpg",
    variants: [
      { id: "a5", nameKey: "a5" },
      { id: "a6", nameKey: "a6" },
      { id: "b5", nameKey: "b5" },
    ],
  },
  {
    id: "pen",
    category: "stationery",
    image: "/luxury-pen-gold.jpg",
    variants: [
      { id: "ballpoint", nameKey: "ballpoint" },
      { id: "rollerball", nameKey: "rollerball" },
      { id: "fountain", nameKey: "fountain" },
    ],
  },
  {
    id: "pencilCase",
    category: "stationery",
    image: "/elegant-pencil-case-leather.jpg",
    variants: [
      { id: "leather", nameKey: "leather" },
      { id: "fabric", nameKey: "fabric" },
    ],
  },
  {
    id: "candle",
    category: "selfcare",
    image: "/aromatic-candle-luxury.jpg",
    variants: [
      { id: "vanilla", nameKey: "vanilla" },
      { id: "lavender", nameKey: "lavender" },
      { id: "sandalwood", nameKey: "sandalwood" },
      { id: "citrus", nameKey: "citrus" },
    ],
  },
  {
    id: "soap",
    category: "selfcare",
    image: "/handmade-natural-soap.jpg",
    variants: [
      { id: "lavender", nameKey: "lavenderSoap" },
      { id: "olive", nameKey: "olive" },
      { id: "goatMilk", nameKey: "goatMilk" },
    ],
  },
  {
    id: "lipBalm",
    category: "selfcare",
    image: "/natural-lip-balm.jpg",
    variants: [
      { id: "cherry", nameKey: "cherry" },
      { id: "vanilla", nameKey: "vanillaLip" },
      { id: "honey", nameKey: "honeyLip" },
    ],
  },
  {
    id: "scarf",
    category: "accessories",
    image: "/silk-scarf-elegant.jpg",
    variants: [
      { id: "silk", nameKey: "silk" },
      { id: "cotton", nameKey: "cotton" },
      { id: "cashmere", nameKey: "cashmere" },
    ],
  },
  {
    id: "keychain",
    category: "accessories",
    image: "/custom-keychain-gold.jpg",
    variants: [
      { id: "gold", nameKey: "gold" },
      { id: "silver", nameKey: "silver" },
      { id: "leather", nameKey: "leatherKeychain" },
    ],
  },
  {
    id: "coaster",
    category: "accessories",
    image: "/placeholder.svg?height=200&width=200",
    variants: [
      { id: "marble", nameKey: "marble" },
      { id: "wood", nameKey: "wood" },
      { id: "cork", nameKey: "cork" },
    ],
  },
]

export const categories: ProductCategory[] = ["drinks", "sweets", "stationery", "selfcare", "accessories"]
