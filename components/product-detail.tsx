"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ShoppingCart, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { AgeVerificationModal } from "@/components/age-verification-modal"
import { useCartStore } from "@/lib/cart-store"
import {
  type DBProduct,
  CATEGORY_LABELS,
  MATERIAL_LABELS,
  getProductImages,
  isPurchasable,
} from "@/lib/products"

function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [imageError, setImageError] = useState(false)

  if (imageError) {
    return (
      <div className={`${className} bg-muted flex items-center justify-center`}>
        <ImageErrorIcon />
      </div>
    )
  }

  return <img src={src || "/placeholder.svg"} alt={alt} className={className} onError={() => setImageError(true)} />
}

export function ProductDetail({ product }: { product: DBProduct }) {
  const images = getProductImages(product)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [showAgeVerification, setShowAgeVerification] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  const { addItem, toggleCart } = useCartStore()

  const inStock = isPurchasable(product)
  const requiresAgeVerification = product.requiresAgeVerification ?? false
  const categoryLabel = product.category ? CATEGORY_LABELS[product.category] : ""

  const addToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name ?? "Producto",
        price: product.price ?? 0,
        image: images[0],
        category: categoryLabel,
        requiresAgeVerification,
      },
      quantity,
    )
    toggleCart()
  }

  const handleAddToCart = () => {
    if (requiresAgeVerification && !ageVerified) {
      setShowAgeVerification(true)
    } else {
      addToCart()
    }
  }

  const handleAgeVerified = () => {
    setAgeVerified(true)
    setShowAgeVerification(false)
    addToCart()
  }

  return (
    <section className="py-8">
      <div className="container px-4">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/shop">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Volver a la Tienda
          </Link>
        </Button>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Images */}
          <div>
            <div className="aspect-[4/5] rounded overflow-hidden mb-4">
              <ImageWithFallback
                src={images[selectedImage]}
                alt={product.name ?? "Producto"}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded overflow-hidden border-2 transition-colors ${selectedImage === idx ? "border-primary" : "border-transparent"
                      }`}
                  >
                    <ImageWithFallback
                      src={img}
                      alt={`${product.name} vista ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-6">
              {categoryLabel && (
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{categoryLabel}</p>
              )}
              <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
              <p className="text-3xl text-primary font-semibold mb-4">${product.price}</p>

              {requiresAgeVerification && (
                <div className="flex items-start gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded mb-4">
                  <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-destructive mb-1">Se requiere verificación de edad</p>
                    <p className="text-sm text-destructive/80">Debe ser mayor de 21 años para comprar este producto.</p>
                  </div>
                </div>
              )}

              {product.description && (
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              )}
            </div>

            {/* Lore Section */}
            {product.lore && (
              <Card className="p-6 mb-6 bg-card/50 border-primary/20">
                <h3 className="font-serif font-semibold mb-2 text-primary">La Leyenda</h3>
                <p className="text-sm leading-relaxed text-muted-foreground italic">{product.lore}</p>
              </Card>
            )}

            {/* Specifications */}
            {(product.specs?.length || product.material) && (
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Especificaciones</h3>
                <div className="space-y-2">
                  {product.material && (
                    <div className="flex justify-between text-sm py-2 border-b border-border/40">
                      <span className="text-muted-foreground">Material</span>
                      <span className="font-medium">{MATERIAL_LABELS[product.material]}</span>
                    </div>
                  )}
                  {product.specs?.map((spec, idx) => (
                    <div key={idx} className="flex justify-between text-sm py-2 border-b border-border/40">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 py-2 border-x border-border">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(prev + 1, product.stock))}
                    className="px-4 py-2 hover:bg-muted transition-colors"
                  >
                    +
                  </button>
                </div>
                <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={!inStock}>
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {inStock ? "Agregar al carrito" : "Agotado"}
                </Button>
              </div>

              {inStock && <p className="text-sm text-muted-foreground">En stock y listo para enviar</p>}
            </div>
          </div>
        </div>
      </div>

      {showAgeVerification && (
        <AgeVerificationModal onVerified={handleAgeVerified} onCancel={() => setShowAgeVerification(false)} />
      )}
    </section>
  )
}
