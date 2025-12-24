"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, ShoppingCart, AlertCircle } from "lucide-react"
import { AgeVerificationModal } from "@/components/age-verification-modal"
import { useCartStore } from "@/lib/cart-store"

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

const PRODUCT_DATA: Record<
  string,
  {
    id: number
    name: string
    price: number
    category: string
    material: string
    image: string
    images: string[]
    description: string
    lore: string
    specs: { label: string; value: string }[]
    inStock: boolean
    requiresAgeVerification: boolean
  }
> = {
  "1": {
    id: 1,
    name: "Colgante Yggdrasil",
    price: 89,
    category: "joyeria",
    material: "Plata de Ley",
    image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
    images: [
      "/norse-tree-of-life-pendant-silver-necklace.jpg",
      "/yggdrasil-pendant-closeup.jpg",
      "/yggdrasil-pendant-worn.jpg",
    ],
    description:
      "Un hermoso colgante de plata de ley que representa a Yggdrasil, el Árbol del Mundo de la mitología nórdica. Cada rama y raíz intrincada está acabada a mano por maestros artesanos.",
    lore: "En la cosmología nórdica, Yggdrasil conecta los nueve reinos y se erige como el eje de la existencia. Llevar este símbolo es portar la sabiduría de las edades y la fortaleza de los antiguos dioses.",
    specs: [
      { label: "Material", value: "Plata de Ley (.925)" },
      { label: "Dimensiones", value: '1,5" x 1,2"' },
      { label: "Largo de la cadena", value: '24" ajustable' },
      { label: "Peso", value: "12g" },
      { label: "Origen", value: "Forjado a mano en Escandinavia" },
    ],
    inStock: true,
    requiresAgeVerification: false,
  },
  "2": {
    id: 2,
    name: "Hacha Berserker",
    price: 349,
    category: "armas",
    material: "Acero Damasco",
    image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
    images: [
      "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
      "/berserker-axe-blade-detail.jpg",
      "/berserker-axe-full-view.jpg",
    ],
    description:
      "Un hacha barbada funcional forjada con acero Damasco de tejido patrónico con empuñadura de roble tallada a mano. Adecuada tanto para exhibición como para práctica de artes marciales históricas europeas.",
    lore: "Nombrada en honor a los legendarios guerreros nórdicos que luchaban en un frenesí de trance, esta hacha encarna el espíritu de la batalla. Cada pliegue del acero Damasco contiene la fortaleza de los guerreros caídos.",
    specs: [
      { label: "Material de la hoja", value: "Acero Damasco (1095/15N20)" },
      { label: "Empuñadura", value: "Roble madurado con envoltura de cuero" },
      { label: "Largo de la hoja", value: '7,5"' },
      { label: "Largo total", value: '22"' },
      { label: "Peso", value: "2,8 lbs" },
      { label: "Filo", value: "Afilado listo para batalla" },
    ],
    inStock: true,
    requiresAgeVerification: false,
  },
  "3": {
    id: 3,
    name: "Hidromiel de Odín",
    price: 45,
    category: "hidromiel",
    material: "Vino de Miel",
    image: "/premium-mead-bottle-with-viking-label.jpg",
    images: ["/premium-mead-bottle-with-viking-label.jpg", "/odins-mead-pouring.jpg", "/odins-mead-glass.jpg"],
    description:
      "Vino de miel premium elaborado con métodos nórdicos tradicionales. Hecho con miel de flores silvestres, agua de manantial pura y envejecido en barriles de roble durante seis meses. 14% ABV. Botella de 750ml.",
    lore: "La leyenda cuenta la historia del Hidromiel de la Poesía, una bebida mítica que otorgaba el don de la sabiduría y la elocuencia. Aunque no podemos prometer inspiración divina, este hidromiel honra esa tradición antigua.",
    specs: [
      { label: "Tipo", value: "Hidromiel Tradicional Dulce" },
      { label: "Alcohol", value: "14% ABV" },
      { label: "Volumen", value: "750ml" },
      { label: "Miel", value: "Flores silvestres, de origen local" },
      { label: "Envejecimiento", value: "6 meses en roble" },
      { label: "Servir", value: "Frío o a temperatura ambiente" },
    ],
    inStock: true,
    requiresAgeVerification: true,
  },
}

export default function ProductPage() {
  const router = useRouter()
  const [productId, setProductId] = useState<string | null>(null)

  useEffect(() => {
    const id = window.location.pathname.split('/').pop()
    setProductId(id || null)
  }, [])

  console.log("Rendering product page for ID:", productId)
  const product = productId ? PRODUCT_DATA[productId] : null
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [showAgeVerification, setShowAgeVerification] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  const { addItem, toggleCart } = useCartStore()
  console.log("Product:", product)
  if (!product) {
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

  const handleAddToCart = () => {
    if (product.requiresAgeVerification && !ageVerified) {
      setShowAgeVerification(true)
    } else {
      addItem(
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          requiresAgeVerification: product.requiresAgeVerification,
        },
        quantity,
      )
      toggleCart()
    }
  }

  const handleAgeVerified = () => {
    setAgeVerified(true)
    setShowAgeVerification(false)
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        requiresAgeVerification: product.requiresAgeVerification,
      },
      quantity,
    )
    toggleCart()
  }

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
                    src={product.images[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {product.images.map((img, idx) => (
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

                  {product.requiresAgeVerification && (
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
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-muted transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={!product.inStock}>
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      {product.inStock ? "Agregar al carrito" : "Agotado"}
                    </Button>
                  </div>

                  {product.inStock && <p className="text-sm text-muted-foreground">En stock y listo para enviar</p>}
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
