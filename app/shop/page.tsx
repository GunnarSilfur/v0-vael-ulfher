"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"
import { Filter } from "lucide-react"

const CATEGORIES = ["all", "jewelry", "mead", "weapons", "leather"]
const MATERIALS = ["all", "silver", "gold", "steel", "leather", "bronze"]
const PRICE_RANGES = [
  { label: "All Prices", value: "all" },
  { label: "Under $50", value: "0-50" },
  { label: "$50 - $150", value: "50-150" },
  { label: "$150 - $300", value: "150-300" },
  { label: "Over $300", value: "300+" },
]

const PRODUCTS = [
  {
    id: 1,
    name: "Yggdrasil Pendant",
    price: 89,
    category: "jewelry",
    material: "silver",
    image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
    handmade: true,
  },
  {
    id: 2,
    name: "Berserker Axe",
    price: 349,
    category: "weapons",
    material: "steel",
    image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
    handmade: true,
  },
  {
    id: 3,
    name: "Odin's Mead",
    price: 45,
    category: "mead",
    material: "honey",
    image: "/premium-mead-bottle-with-viking-label.jpg",
    handmade: true,
  },
  {
    id: 4,
    name: "Mjolnir Ring",
    price: 129,
    category: "jewelry",
    material: "silver",
    image: "/thor-hammer-mjolnir-silver-ring.jpg",
    handmade: true,
  },
  {
    id: 5,
    name: "Rune Bracer",
    price: 75,
    category: "leather",
    material: "leather",
    image: "/leather-viking-bracer-with-carved-runes.jpg",
    handmade: true,
  },
  {
    id: 6,
    name: "Seax Knife",
    price: 189,
    category: "weapons",
    material: "steel",
    image: "/viking-seax-knife-with-carved-handle.jpg",
    handmade: true,
  },
  {
    id: 7,
    name: "Valkyrie Torc",
    price: 249,
    category: "jewelry",
    material: "gold",
    image: "/norse-gold-torc-neck-ring.jpg",
    handmade: true,
  },
  {
    id: 8,
    name: "Honey Mead Classic",
    price: 38,
    category: "mead",
    material: "honey",
    image: "/traditional-honey-mead-bottle.jpg",
    handmade: true,
  },
  {
    id: 9,
    name: "Viking Belt",
    price: 95,
    category: "leather",
    material: "leather",
    image: "/viking-leather-belt-with-bronze-buckle.jpg",
    handmade: true,
  },
  {
    id: 10,
    name: "Valknut Pendant",
    price: 79,
    category: "jewelry",
    material: "bronze",
    image: "/valknut-bronze-pendant-necklace.jpg",
    handmade: true,
  },
  {
    id: 11,
    name: "War Axe",
    price: 425,
    category: "weapons",
    material: "steel",
    image: "/viking-war-axe-hand-forged.jpg",
    handmade: true,
  },
  {
    id: 12,
    name: "Spiced Mead",
    price: 52,
    category: "mead",
    material: "honey",
    image: "/spiced-mead-bottle-with-nordic-design.jpg",
    handmade: true,
  },
]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedMaterial, setSelectedMaterial] = useState("all")
  const [selectedPrice, setSelectedPrice] = useState("all")
  const [handmadeOnly, setHandmadeOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedCategory !== "all" && product.category !== selectedCategory) return false
    if (selectedMaterial !== "all" && product.material !== selectedMaterial) return false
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
              alt="Viking marketplace"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          <div className="container relative z-10 px-4 text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">The Marketplace</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover authentic Viking treasures crafted by master artisans
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container px-4">
            <div className="flex gap-8">
              {/* Filters Sidebar - Desktop */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24 space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Category</h3>
                    <div className="space-y-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedCategory === cat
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
                          className={`block w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedMaterial === mat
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
                    <h3 className="font-semibold mb-3">Price Range</h3>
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
                      <span className="text-sm">Handmade Only</span>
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
                    {showFilters ? "Hide Filters" : "Show Filters"}
                  </Button>
                </div>

                {/* Mobile Filters */}
                {showFilters && (
                  <div className="lg:hidden mb-6 p-4 border border-border rounded space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Category</h3>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1 rounded text-sm transition-colors ${
                              selectedCategory === cat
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
                            className={`px-3 py-1 rounded text-sm transition-colors ${
                              selectedMaterial === mat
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
                      <h3 className="font-semibold mb-3">Price Range</h3>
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
                      <span className="text-sm">Handmade Only</span>
                    </label>
                  </div>
                )}

                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <p className="text-muted-foreground">
                    {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                  </p>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <Link key={product.id} href={`/product/${product.id}`} className="group">
                        <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                          <div className="aspect-[4/5] relative overflow-hidden">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {product.handmade && (
                              <div className="absolute top-3 right-3 px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                                Handmade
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
                      No products match your filters. Try adjusting your selection.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
