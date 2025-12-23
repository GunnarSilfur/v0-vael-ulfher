import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sword, Gem, Wine, Shield, Hammer, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/cinematic-viking-longship-sailing-through-misty-fj.jpg"
              alt="Viking longship"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-balance mb-6">
              Forged by the North
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
              Authentic Viking heritage meets modern craftsmanship. Discover jewelry, weapons, and traditions of the
              Norse.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/shop">Explore the Collection</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
                <Link href="/combat">Train Like a Warrior</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 bg-card">
          <div className="container px-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">The Marketplace</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Each piece tells a story of ancient tradition and masterful craftsmanship
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/shop?category=jewelry" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/norse-rune-pendant-necklace-on-stone.jpg"
                      alt="Norse Jewelry"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Gem className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Jewelry</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Rings, torcs, pendants, and runic talismans crafted with ancient techniques
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=mead" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/traditional-mead-bottles-in-wooden-mead-hall.jpg"
                      alt="Mead"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Wine className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Mead</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Traditional honey wine brewed using time-honored Norse recipes
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=weapons" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/hand-forged-viking-axe-and-knife-on-wooden-table.jpg"
                      alt="Weapons"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Sword className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Weapons</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Hand-forged axes, knives, and swords for collectors and practitioners
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=leather" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/leather-viking-bracers-and-belt-with-norse-pattern.jpg"
                      alt="Leather Goods"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Leather Goods</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Belts, bracers, bags, and armor pieces made from quality leather
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/viking-combat-training-sword-fighting.jpg"
                      alt="Combat Training"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Combat Classes</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      HEMA, Viking combat, and medieval swordsmanship training
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat#workshops" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src="/blacksmith-forging-viking-sword-workshop.jpg"
                      alt="Workshops"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Hammer className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Workshops</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Learn blacksmithing, leatherworking, and traditional crafts
                    </p>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Crafted by Tradition</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  We honor the legacy of the Norse people through authentic craftsmanship and cultural preservation.
                  Every piece we create connects you to a thousand-year lineage of warriors, artisans, and explorers.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  From hand-forged steel to traditional mead recipes, we maintain the highest standards of quality while
                  embracing modern innovation. Our combat training brings ancient techniques to life for today's
                  practitioners.
                </p>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Discover Our Story</Link>
                </Button>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded">
                <img src="/viking-blacksmith-forging-metal-in-workshop-with-d.jpg" alt="Craftsman at work" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-card">
          <div className="container px-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">Featured Treasures</h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Our most sought-after pieces, each with its own tale
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  name: "Yggdrasil Pendant",
                  price: "$89",
                  image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
                },
                {
                  name: "Berserker Axe",
                  price: "$349",
                  image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
                },
                {
                  name: "Odin's Mead",
                  price: "$45",
                  image: "/premium-mead-bottle-with-viking-label.jpg",
                },
              ].map((product, i) => (
                <Link key={i} href={`/product/${i + 1}`} className="group">
                  <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                    <div className="aspect-[4/5] relative overflow-hidden">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <p className="text-primary font-semibold">{product.price}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/shop">View All Products</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
