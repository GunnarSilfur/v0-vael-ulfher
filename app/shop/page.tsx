"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Filter } from "lucide-react"
import { createClient } from '@/lib/supabase/client'

// Tipo para los productos de Supabase
interface Product {
  id: number
  name: string
  price: number
  img_url: string
  title: string
  subtitle: string
  descriptcion: string
  stock: number
  created_at: string
}

// Hook personalizado para obtener productos de Supabase
function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      console.log("[v0] Starting fetchProducts")
      try {
        const supabase = createClient()
        console.log("[v0] Supabase client created successfully")

        const { data: Products, error: queryError } = await supabase
          .from('Products')
          .select('*')

        console.log("[v0] Query completed, data:", Products, "error:", queryError)

        if (queryError) {
          setError(queryError.message)
          console.error("[v0] Supabase query error:", queryError)
        } else {
          setProducts(Products || [])
          console.log("[v0] Products set:", Products?.length || 0, "items")
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error desconocido'
        setError(errorMessage)
        console.error("[v0] Fetch products exception:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return { products, loading, error }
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

const CATEGORIES = ["todos", "joyeria", "hidromiel", "armas", "cuero"]
const MATERIALS = ["todos", "plata", "oro", "acero", "cuero", "bronce"]
const PRICE_RANGES = [
  { label: "Todos los Precios", value: "all" },
  { label: "Menos de $50", value: "0-50" },
  { label: "$50 - $150", value: "50-150" },
  { label: "$150 - $300", value: "150-300" },
  { label: "Más de $300", value: "300+" },
]

const PRODUCTS = [
  {
    id: 1,
    name: "Colgante Yggdrasil",
    price: 89,
    category: "joyeria",
    material: "plata",
    image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
    handmade: true,
  },
  {
    id: 2,
    name: "Hacha Berserker",
    price: 349,
    category: "armas",
    material: "acero",
    image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
    handmade: true,
  },
  {
    id: 3,
    name: "Hidromiel de Odín",
    price: 45,
    category: "hidromiel",
    material: "miel",
    image: "/premium-mead-bottle-with-viking-label.jpg",
    handmade: true,
  },
  {
    id: 4,
    name: "Anillo Mjolnir",
    price: 129,
    category: "joyeria",
    material: "plata",
    image: "/thor-hammer-mjolnir-silver-ring.jpg",
    handmade: true,
  },
  {
    id: 5,
    name: "Brazalete Rúnico",
    price: 75,
    category: "cuero",
    material: "cuero",
    image: "/leather-viking-bracer-with-carved-runes.jpg",
    handmade: true,
  },
  {
    id: 6,
    name: "Cuchillo Seax",
    price: 189,
    category: "armas",
    material: "acero",
    image: "/viking-seax-knife-with-carved-handle.jpg",
    handmade: true,
  },
  {
    id: 7,
    name: "Torques Valkyria",
    price: 249,
    category: "joyeria",
    material: "oro",
    image: "/norse-gold-torc-neck-ring.jpg",
    handmade: true,
  },
  {
    id: 8,
    name: "Hidromiel Clásico",
    price: 38,
    category: "hidromiel",
    material: "miel",
    image: "/traditional-honey-mead-bottle.jpg",
    handmade: true,
  },
  {
    id: 9,
    name: "Cinturón Vikingo",
    price: 95,
    category: "cuero",
    material: "cuero",
    image: "/viking-leather-belt-with-bronze-buckle.jpg",
    handmade: true,
  },
  {
    id: 10,
    name: "Colgante Valknut",
    price: 79,
    category: "joyeria",
    material: "bronce",
    image: "/valknut-bronze-pendant-necklace.jpg",
    handmade: true,
  },
  {
    id: 11,
    name: "Hacha de Guerra",
    price: 425,
    category: "armas",
    material: "acero",
    image: "/viking-war-axe-hand-forged.jpg",
    handmade: true,
  },
  {
    id: 12,
    name: "Hidromiel Especiado",
    price: 52,
    category: "hidromiel",
    material: "miel",
    image: "/spiced-mead-bottle-with-nordic-design.jpg",
    handmade: true,
  },
]

export default function ShopPage() {
  const { products: supabaseProducts, loading, error } = useProducts()
  const [selectedCategory, setSelectedCategory] = useState("todos")
  const [selectedMaterial, setSelectedMaterial] = useState("todos")
  const [selectedPrice, setSelectedPrice] = useState("all")
  const [handmadeOnly, setHandmadeOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  // Convertir productos de Supabase al formato esperado, usar datos locales si no hay conexión
  const displayProducts = supabaseProducts.length > 0 ? supabaseProducts.map(p => ({
    id: p.id,
    name: p.name || p.title,
    price: p.price,
    category: "todos",
    material: "todos",
    image: p.img_url,
    handmade: true,
  })) : PRODUCTS

  const filteredProducts = displayProducts.filter((product) => {
    if (selectedCategory !== "todos" && product.category !== selectedCategory) return false
    if (selectedMaterial !== "todos" && product.material !== selectedMaterial) return false
    if (handmadeOnly && !product.handmade) return false

    if (selectedPrice !== "all") {
      const [min, max] = selectedPrice
        .split("-")
        .map((v) => (v === "+" ? Number.POSITIVE_INFINITY : Number.parseInt(v)))
      if (product.price < min || product.price > max) return false
    }

    return true
  })

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <img
              src="/viking-marketplace-wooden-stalls-with-goods.jpg"
              alt="Mercado vikingo"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="relative z-10 flex items-center justify-center min-h-[300px]">
            <div className="container px-4 text-center mx-auto">
              <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">El Mercado</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Descubre auténticos tesoros vikingos elaborados por maestros artesanos
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            {/* Estado de carga y errores */}
            {loading && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Cargando productos...</p>
              </div>
            )}
            {error && (
              <div className="text-center py-12 mb-6 p-4 bg-destructive/10 rounded">
                <p className="text-destructive">Error al cargar los productos: {error}</p>
                <p className="text-sm text-muted-foreground mt-2">Mostrando productos locales</p>
              </div>
            )}

            {!loading && (
              <div className="flex gap-8">
                {/* Filters Sidebar - Desktop */}
                <aside className="hidden lg:block w-64 flex-shrink-0">
                  <div className="sticky top-24 space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Categoría</h3>
                      <div className="space-y-2">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${selectedCategory === cat
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                              }`}
                          >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Material</h3>
                      <div className="space-y-2">
                        {MATERIALS.map((mat) => (
                          <button
                            key={mat}
                            onClick={() => setSelectedMaterial(mat)}
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${selectedMaterial === mat
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                              }`}
                          >
                            {mat.charAt(0).toUpperCase() + mat.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Rango de Precio</h3>
                      <div className="space-y-2">
                        {PRICE_RANGES.map((range) => (
                          <button
                            key={range.value}
                            onClick={() => setSelectedPrice(range.value)}
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${selectedPrice === range.value
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                              }`}
                          >
                            {range.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={handmadeOnly}
                          onChange={(e) => setHandmadeOnly(e.target.checked)}
                          className="rounded border-border"
                        />
                        <span className="text-sm">Solo Hecho a Mano</span>
                      </label>
                    </div>
                  </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                  {/* Mobile Filter Toggle */}
                  <div className="lg:hidden mb-6">
                    <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="w-full">
                      <Filter className="h-4 w-4 mr-2" />
                      {showFilters ? "Ocultar Filtros" : "Mostrar Filtros"}
                    </Button>
                  </div>

                  {/* Mobile Filters */}
                  {showFilters && (
                    <div className="lg:hidden mb-6 p-4 border border-border rounded space-y-6">
                      <div>
                        <h3 className="font-semibold mb-3">Categoría</h3>
                        <div className="flex flex-wrap gap-2">
                          {CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => setSelectedCategory(cat)}
                              className={`px-3 py-1 rounded text-sm transition-colors ${selectedCategory === cat
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                                }`}
                            >
                              {cat.charAt(0).toUpperCase() + cat.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3">Material</h3>
                        <div className="flex flex-wrap gap-2">
                          {MATERIALS.map((mat) => (
                            <button
                              key={mat}
                              onClick={() => setSelectedMaterial(mat)}
                              className={`px-3 py-1 rounded text-sm transition-colors ${selectedMaterial === mat
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                                }`}
                            >
                              {mat.charAt(0).toUpperCase() + mat.slice(1)}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3">Rango de Precio</h3>
                        <select
                          value={selectedPrice}
                          onChange={(e) => setSelectedPrice(e.target.value)}
                          className="w-full px-3 py-2 bg-input border border-border rounded"
                        >
                          {PRICE_RANGES.map((range) => (
                            <option key={range.value} value={range.value}>
                              {range.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={handmadeOnly}
                          onChange={(e) => setHandmadeOnly(e.target.checked)}
                          className="rounded border-border"
                        />
                        <span className="text-sm">Solo Hecho a Mano</span>
                      </label>
                    </div>
                  )}

                  {/* Results Header */}
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-muted-foreground">
                      {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
                    </p>
                  </div>

                  {/* Product Grid */}
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredProducts.map((product) => (
                        <Link key={product.id} href={`/product/${product.id}`} className="group">
                          <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                            <div className="aspect-[4/5] relative overflow-hidden">
                              <ImageWithFallback
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {product.handmade && (
                                <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                                  Hecho a Mano
                                </div>
                              )}
                            </div>
                            <div className="p-4">
                              <h3 className="font-semibold mb-1">{product.name}</h3>
                              <p className="text-sm text-muted-foreground mb-2 capitalize">{product.category}</p>
                              <p className="text-primary font-semibold">${product.price}</p>
                            </div>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">
                        No hay productos que coincidan con tus filtros. Intenta ajustar tu selección.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
