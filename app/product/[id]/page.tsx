"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, ShoppingCart, AlertCircle } from "lucide-react"
import { AgeVerificationModal } from "@/components/age-verification-modal"
import { useCartStore } from "@/lib/cart-store"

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
    name: "Yggdrasil Pendant",
    price: 89,
    category: "jewelry",
    material: "Sterling Silver",
    image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
    images: [
      "/norse-tree-of-life-pendant-silver-necklace.jpg",
      "/yggdrasil-pendant-closeup.jpg",
      "/yggdrasil-pendant-worn.jpg",
    ],
    description:
      "A beautifully crafted sterling silver pendant depicting Yggdrasil, the World Tree from Norse mythology. Each intricate branch and root is hand-finished by master craftsmen.",
    lore: "In Norse cosmology, Yggdrasil connects the nine realms and stands as the axis of existence. To wear this symbol is to carry the wisdom of the ages and the strength of the ancient gods.",
    specs: [
      { label: "Material", value: "Sterling Silver (.925)" },
      { label: "Dimensions", value: '1.5" x 1.2"' },
      { label: "Chain Length", value: '24" adjustable' },
      { label: "Weight", value: "12g" },
      { label: "Origin", value: "Hand-forged in Scandinavia" },
    ],
    inStock: true,
    requiresAgeVerification: false,
  },
  "2": {
    id: 2,
    name: "Berserker Axe",
    price: 349,
    category: "weapons",
    material: "Damascus Steel",
    image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
    images: [
      "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
      "/berserker-axe-blade-detail.jpg",
      "/berserker-axe-full-view.jpg",
    ],
    description:
      "A functional bearded axe forged from pattern-welded Damascus steel with a hand-carved oak handle. Suitable for both display and historical European martial arts practice.",
    lore: "Named after the legendary Norse warriors who fought in a trance-like fury, this axe embodies the spirit of battle. Each fold of the Damascus steel contains the strength of fallen warriors.",
    specs: [
      { label: "Blade Material", value: "Damascus Steel (1095/15N20)" },
      { label: "Handle", value: "Seasoned Oak with Leather Wrap" },
      { label: "Blade Length", value: '7.5"' },
      { label: "Total Length", value: '22"' },
      { label: "Weight", value: "2.8 lbs" },
      { label: "Edge", value: "Battle-ready sharpened" },
    ],
    inStock: true,
    requiresAgeVerification: false,
  },
  "3": {
    id: 3,
    name: "Odin's Mead",
    price: 45,
    category: "mead",
    material: "Honey Wine",
    image: "/premium-mead-bottle-with-viking-label.jpg",
    images: ["/premium-mead-bottle-with-viking-label.jpg", "/odins-mead-pouring.jpg", "/odins-mead-glass.jpg"],
    description:
      "Premium honey wine crafted using traditional Norse methods. Made with wildflower honey, pure spring water, and aged in oak barrels for six months. 14% ABV. 750ml bottle.",
    lore: "Legend tells of the Mead of Poetry, a mythical beverage that granted the gift of wisdom and eloquence. While we cannot promise divine inspiration, this mead honors that ancient tradition.",
    specs: [
      { label: "Type", value: "Traditional Sweet Mead" },
      { label: "Alcohol", value: "14% ABV" },
      { label: "Volume", value: "750ml" },
      { label: "Honey", value: "Wildflower, locally sourced" },
      { label: "Aging", value: "6 months in oak" },
      { label: "Serve", value: "Chilled or room temperature" },
    ],
    inStock: true,
    requiresAgeVerification: true,
  },
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = PRODUCT_DATA[params.id]
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [showAgeVerification, setShowAgeVerification] = useState(false)
  const [ageVerified, setAgeVerified] = useState(false)
  const { addItem, toggleCart } = useCartStore()

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <Button asChild>
              <Link href="/shop">Return to Shop</Link>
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
                Back to Shop
              </Link>
            </Button>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Images */}
              <div>
                <div className="aspect-[4/5] rounded overflow-hidden mb-4">
                  <img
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
                      className={`aspect-square rounded overflow-hidden border-2 transition-colors ${
                        selectedImage === idx ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`${product.name} view ${idx + 1}`}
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
                        <p className="text-sm font-semibold text-destructive mb-1">Age Verification Required</p>
                        <p className="text-sm text-destructive/80">You must be 21+ to purchase this product.</p>
                      </div>
                    </div>
                  )}

                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                {/* Lore Section */}
                <Card className="p-6 mb-6 bg-card/50 border-primary/20">
                  <h3 className="font-serif font-semibold mb-2 text-primary">The Legend</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground italic">{product.lore}</p>
                </Card>

                {/* Specifications */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Specifications</h3>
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
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                  </div>

                  {product.inStock && <p className="text-sm text-muted-foreground">In stock and ready to ship</p>}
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
