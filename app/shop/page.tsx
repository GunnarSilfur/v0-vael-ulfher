"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Filter } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import {
  type DBProduct,
  type Category,
  type Material,
  CATEGORY_LABELS,
  MATERIAL_LABELS,
  PRODUCT_COLUMNS,
  getProductImages,
} from "@/lib/products"

function useProducts() {
  const [products, setProducts] = useState<DBProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const supabase = createClient()
        const { data, error: queryError } = await supabase
          .from("Products")
          .select(PRODUCT_COLUMNS)
          .order("created_at", { ascending: false })

        if (queryError) {
          setError(queryError.message)
        } else {
          setProducts((data as unknown as DBProduct[]) || [])
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido")
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return { products, loading, error }
}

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

const CATEGORY_OPTIONS: Array<{ value: Category | "all"; label: string }> = [
  { value: "all", label: "Todas" },
  { value: "jewelry", label: CATEGORY_LABELS.jewelry },
  { value: "mead", label: CATEGORY_LABELS.mead },
  { value: "equipment", label: CATEGORY_LABELS.equipment },
  { value: "notebooks", label: CATEGORY_LABELS.notebooks },
]

const MATERIAL_OPTIONS: Array<{ value: Material | "all"; label: string }> = [
  { value: "all", label: "Todos" },
  { value: "silver", label: MATERIAL_LABELS.silver },
  { value: "gold", label: MATERIAL_LABELS.gold },
  { value: "steel", label: MATERIAL_LABELS.steel },
  { value: "leather", label: MATERIAL_LABELS.leather },
  { value: "bronze", label: MATERIAL_LABELS.bronze },
  { value: "other", label: MATERIAL_LABELS.other },
]

const PRICE_RANGES = [
  { label: "Todos los Precios", value: "all" },
  { label: "Menos de $50", value: "0-50" },
  { label: "$50 - $150", value: "50-150" },
  { label: "$150 - $300", value: "150-300" },
  { label: "Más de $300", value: "300+" },
]

export default function ShopPage() {
  const { products, loading, error } = useProducts()
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all")
  const [selectedMaterial, setSelectedMaterial] = useState<Material | "all">("all")
  const [selectedPrice, setSelectedPrice] = useState("all")
  const [handmadeOnly, setHandmadeOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "all" && product.category !== selectedCategory) return false
    if (selectedMaterial !== "all" && product.material !== selectedMaterial) return false
    if (handmadeOnly && !product.handcrafted) return false

    const price = product.price ?? 0
    if (selectedPrice !== "all") {
      if (selectedPrice === "300+") {
        if (price < 300) return false
      } else {
        const [min, max] = selectedPrice.split("-").map((v) => Number.parseInt(v))
        if (price < min || price > max) return false
      }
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
            {loading && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Cargando productos...</p>
              </div>
            )}
            {error && (
              <div className="text-center py-12 mb-6 p-4 bg-destructive/10 rounded">
                <p className="text-destructive">Error al cargar los productos: {error}</p>
              </div>
            )}

            {!loading && !error && (
              <div className="flex gap-8">
                {/* Filters Sidebar - Desktop */}
                <aside className="hidden lg:block w-64 flex-shrink-0">
                  <div className="sticky top-24 space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Categoría</h3>
                      <div className="space-y-2">
                        {CATEGORY_OPTIONS.map((cat) => (
                          <button
                            key={cat.value}
                            onClick={() => setSelectedCategory(cat.value)}
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                              selectedCategory === cat.value
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Material</h3>
                      <div className="space-y-2">
                        {MATERIAL_OPTIONS.map((mat) => (
                          <button
                            key={mat.value}
                            onClick={() => setSelectedMaterial(mat.value)}
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                              selectedMaterial === mat.value
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                          >
                            {mat.label}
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
                            className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                              selectedPrice === range.value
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
                          {CATEGORY_OPTIONS.map((cat) => (
                            <button
                              key={cat.value}
                              onClick={() => setSelectedCategory(cat.value)}
                              className={`px-3 py-1 rounded text-sm transition-colors ${
                                selectedCategory === cat.value
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3">Material</h3>
                        <div className="flex flex-wrap gap-2">
                          {MATERIAL_OPTIONS.map((mat) => (
                            <button
                              key={mat.value}
                              onClick={() => setSelectedMaterial(mat.value)}
                              className={`px-3 py-1 rounded text-sm transition-colors ${
                                selectedMaterial === mat.value
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {mat.label}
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
                                src={getProductImages(product)[0]}
                                alt={product.name ?? "Producto"}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              {product.handcrafted && (
                                <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                                  Hecho a Mano
                                </div>
                              )}
                            </div>
                            <div className="p-4">
                              <h3 className="font-semibold mb-1">{product.name}</h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {product.category ? CATEGORY_LABELS[product.category] : ""}
                              </p>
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
