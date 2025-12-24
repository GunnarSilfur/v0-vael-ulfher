"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, ShoppingCart, AlertCircle, AlertTriangle } from "lucide-react"
import { AgeVerificationModal } from "@/components/age-verification-modal"
import { useCartStore } from "@/lib/cart-store"
import { createClient } from '@supabase/supabase-js'

// Tipo para los productos de Supabase
interface Product {
  id: number
  name: string
  price: number
  img_url: string
  images_url?: string[]
  description: string
  lore: string
  category: string
  handcrafted: boolean
  material: string
  specs?: Array<{ label: string; value: string }>
  stock: number
  requires_age_verification: boolean
}

// Componente para manejar imágenes con fallback a X
function ImageWithFallback({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [imageError, setImageError] = useState(false)

  if (imageError) {
    return (
      <div className={`${className} bg-muted flex items-center justify-center`}>
        <ImageErrorIcon />
      </div>
    )
  }

  return <img src={src} alt={alt} className={className} onError={() => setImageError(true)} />
}

export default function ProductPage() {
  const router = useRouter()
  const [productId, setProductId] = useState<string | null>(null)
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [showAgeVerification, setShowAgeVerification] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  const { addItem, toggleCart } = useCartStore()

  // Obtener el ID del producto de la URL
  useEffect(() => {
    const id = window.location.pathname.split('/').pop()
    setProductId(id || null)
  }, [])

  // Consultar el producto desde Supabase
  useEffect(() => {
    if (!productId) return

    async function fetchProduct() {
      try {
        setLoading(true)
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL || '',
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
        )

        const { data, error: queryError } = await supabase
          .from('Products')
          .select('*')
          .eq('id', parseInt(productId))

        if (queryError) {
          setError("Producto no encontrado")
          console.error("Error fetching product:", queryError)
        } else if (!data || data.length === 0) {
          setError("Producto no encontrado")
          console.error("No product found with id:", productId)
        } else {
          let product = data[0]

          // Parse specs si viene como string JSON
          if (product && typeof product.specs === 'string') {
            try {
              product.specs = JSON.parse(product.specs)
            } catch (e) {
              console.error("Error parsing specs:", e)
              product.specs = []
            }
          }

          setProduct(product)
          console.log("Product data:", product)
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
        setError(errorMessage)
        console.error("Error:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [productId])

  const handleAddToCart = () => {
    if (!product) return

    if (product.requires_age_verification && !ageVerified) {
      setShowAgeVerification(true)
    } else {
      addItem(
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.img_url,
          category: product.category,
          requiresAgeVerification: product.requires_age_verification,
        },
        quantity,
      )
      toggleCart()
    }
  }

  const handleAgeVerified = () => {
    if (!product) return

    setAgeVerified(true)
    setShowAgeVerification(false)
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.img_url,
        category: product.category,
        requiresAgeVerification: product.requires_age_verification,
      },
      quantity,
    )
    toggleCart()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Cargando producto...</h1>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
            <Button asChild>
              <Link href="/shop">Volver a la Tienda</Link>
            </Button>
          </div>
        </main>
        <SiteFooter />
      </div>
    )
  }

  const images = product.images_url || [product.img_url]
  const inStock = product.stock > 0

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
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
                    src={images[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`aspect-square rounded overflow-hidden border-2 transition-colors ${selectedImage === idx ? "border-primary" : "border-transparent"
                        }`}
                    >
                      <ImageWithFallback
                        src={img || "/placeholder.svg"}
                        alt={`${product.name} vista ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div>
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
                  <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
                  <p className="text-3xl text-primary font-semibold mb-4">${product.price}</p>

                  {product.requires_age_verification && (
                    <div className="flex items-start gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded mb-4">
                      <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-destructive mb-1">Se requiere verificación de edad</p>
                        <p className="text-sm text-destructive/80">Debe ser mayor de 21 años para comprar este producto.</p>
                      </div>
                    </div>
                  )}

                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                {/* Lore Section */}
                <Card className="p-6 mb-6 bg-card/50 border-primary/20">
                  <h3 className="font-serif font-semibold mb-2 text-primary">La Leyenda</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground italic">{product.lore}</p>
                </Card>

                {/* Specifications */}
                {product.specs && product.specs.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-3">Especificaciones</h3>
                    <div className="space-y-2">
                      {product.specs.map((spec, idx) => (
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
                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                        disabled={quantity >= product.stock}
                        className="px-4 py-2 hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        +
                      </button>
                    </div>
                    <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={!inStock}>
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      {inStock ? "Agregar al carrito" : "Agotado"}
                    </Button>
                  </div>

                  {inStock && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">En stock y listo para enviar</p>
                      {product.stock < 3 && (
                        <div className="flex items-center gap-2 text-sm text-destructive font-semibold">
                          <AlertTriangle className="h-4 w-4" />
                          <span>Última pieza disponible</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {showAgeVerification && (
        <AgeVerificationModal onVerified={handleAgeVerified} onCancel={() => setShowAgeVerification(false)} />
      )}
    </div>
  )
}
