"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { products, categories, type ProductCategory, type Product } from "@/lib/products-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { X, Check, ArrowLeft, Package, Send, ChevronDown } from "lucide-react"

interface SelectedProduct {
  productId: string
  variantId?: string
}

export default function BoxDesignerPage() {
  const { t } = useI18n()
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "all">("all")
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [openVariantSelector, setOpenVariantSelector] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    notes: "",
  })

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory)

  const addProduct = (product: Product, variantId?: string) => {
    // If product has variants and no variant selected, open selector
    if (product.variants && product.variants.length > 0 && !variantId) {
      setOpenVariantSelector(product.id)
      return
    }

    const newProduct: SelectedProduct = {
      productId: product.id,
      variantId: variantId,
    }

    // Check if same product with same variant already exists
    const exists = selectedProducts.some((p) => p.productId === product.id && p.variantId === variantId)

    if (!exists) {
      setSelectedProducts((prev) => [...prev, newProduct])
    }
    setOpenVariantSelector(null)
  }

  const removeProduct = (index: number) => {
    setSelectedProducts((prev) => prev.filter((_, i) => i !== index))
  }

  const clearBox = () => {
    setSelectedProducts([])
  }

  const getProductName = (productId: string) => {
    const productKey = productId as keyof typeof t.boxDesigner.products
    return t.boxDesigner.products[productKey]?.name || productId
  }

  const getVariantName = (variantKey: string) => {
    const variants = t.boxDesigner.variants as Record<string, string>
    return variants[variantKey] || variantKey
  }

  const getProductImage = (productId: string) => {
    return products.find((p) => p.id === productId)?.image || ""
  }

  const getProduct = (productId: string) => {
    return products.find((p) => p.id === productId)
  }

  const formatProductDisplay = (selected: SelectedProduct) => {
    const productName = getProductName(selected.productId)
    if (selected.variantId) {
      const variantName = getVariantName(selected.variantId)
      return `${productName} - ${variantName}`
    }
    return productName
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedProducts.length < 3) return

    setIsSubmitting(true)

    const formattedProducts = selectedProducts.map((p) => formatProductDisplay(p))

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Here you would normally send to your backend/email
    console.log("Box request:", {
      products: formattedProducts,
      contact: formData,
    })

    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const resetForm = () => {
    setSelectedProducts([])
    setFormData({ name: "", email: "", phone: "", notes: "" })
    setIsSuccess(false)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">{t.boxDesigner.successTitle}</h1>
          <p className="text-muted-foreground mb-8">{t.boxDesigner.successMessage}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.boxDesigner.backToHome}
              </Button>
            </Link>
            <Button onClick={resetForm} className="bg-primary text-primary-foreground">
              <Package className="w-4 h-4 mr-2" />
              {t.boxDesigner.createAnother}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="İşte Kutu Logo" width={50} height={50} className="object-contain" />
          </Link>
          <h1 className="text-xl font-bold text-foreground">{t.boxDesigner.title}</h1>
          <Link href="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t.boxDesigner.backToHome}
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-center text-muted-foreground mb-8">{t.boxDesigner.subtitle}</p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Products Section */}
          <div className="lg:col-span-2">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("all")}
                className={selectedCategory === "all" ? "bg-primary text-primary-foreground" : ""}
              >
                {t.boxDesigner.categories.all}
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-primary text-primary-foreground" : ""}
                >
                  {t.boxDesigner.categories[category]}
                </Button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {filteredProducts.map((product) => {
                const isSelected = selectedProducts.some((p) => p.productId === product.id)
                const isVariantSelectorOpen = openVariantSelector === product.id

                return (
                  <div
                    key={product.id}
                    className={`relative bg-card border rounded-xl p-3 transition-all ${
                      isSelected ? "border-primary ring-2 ring-primary/20" : "border-border"
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center z-10">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}

                    <div className="cursor-pointer" onClick={() => addProduct(product)}>
                      <div className="aspect-square relative mb-2 rounded-lg overflow-hidden bg-muted">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={getProductName(product.id)}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <p className="text-sm font-medium text-foreground text-center line-clamp-2">
                        {getProductName(product.id)}
                      </p>
                      <p className="text-xs text-muted-foreground text-center mt-1">
                        {t.boxDesigner.categories[product.category]}
                      </p>
                    </div>

                    {product.variants && product.variants.length > 0 && (
                      <div className="mt-2">
                        {isVariantSelectorOpen ? (
                          <div className="space-y-1 bg-muted/50 rounded-lg p-2 max-h-32 overflow-y-auto">
                            {product.variants.map((variant) => (
                              <button
                                key={variant.id}
                                onClick={() => addProduct(product, variant.id)}
                                className="w-full text-left text-xs py-1.5 px-2 rounded hover:bg-primary/10 transition-colors text-foreground"
                              >
                                {getVariantName(variant.nameKey)}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <button
                            onClick={() => setOpenVariantSelector(product.id)}
                            className="w-full text-xs text-primary hover:underline flex items-center justify-center gap-1 mt-1"
                          >
                            {t.boxDesigner.selectVariant}
                            <ChevronDown className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Box Summary & Form */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                {t.boxDesigner.yourBox}
                {selectedProducts.length > 0 && (
                  <span className="text-sm font-normal text-muted-foreground">
                    ({selectedProducts.length} {t.boxDesigner.itemCount})
                  </span>
                )}
              </h2>

              {/* Selected Products */}
              {selectedProducts.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground text-sm">{t.boxDesigner.emptyBox}</div>
              ) : (
                <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                  {selectedProducts.map((selected, index) => (
                    <div
                      key={`${selected.productId}-${selected.variantId}-${index}`}
                      className="flex items-center gap-3 bg-muted/50 rounded-lg p-2"
                    >
                      <div className="w-10 h-10 relative rounded overflow-hidden flex-shrink-0">
                        <Image
                          src={getProductImage(selected.productId) || "/placeholder.svg"}
                          alt={getProductName(selected.productId)}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm text-foreground block truncate">
                          {getProductName(selected.productId)}
                        </span>
                        {selected.variantId && (
                          <span className="text-xs text-primary">{getVariantName(selected.variantId)}</span>
                        )}
                      </div>
                      <button
                        onClick={() => removeProduct(index)}
                        className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {selectedProducts.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearBox} className="text-muted-foreground mb-4 w-full">
                  {t.boxDesigner.clearBox}
                </Button>
              )}

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-semibold text-foreground">{t.boxDesigner.contactInfo}</h3>

                <Input
                  placeholder={t.boxDesigner.name}
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
                <Input
                  type="email"
                  placeholder={t.boxDesigner.email}
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
                <Input
                  type="tel"
                  placeholder={t.boxDesigner.phone}
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  required
                />
                <Textarea
                  placeholder={t.boxDesigner.notesPlaceholder}
                  value={formData.notes}
                  onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                  rows={3}
                />

                {selectedProducts.length < 3 && selectedProducts.length > 0 && (
                  <p className="text-sm text-amber-600">{t.boxDesigner.minItems}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground"
                  disabled={selectedProducts.length < 3 || isSubmitting}
                >
                  {isSubmitting ? (
                    t.boxDesigner.sending
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      {t.boxDesigner.sendRequest}
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
