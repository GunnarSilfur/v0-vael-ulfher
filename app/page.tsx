'use client'

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { Sword, Gem, Wine, Shield, Hammer, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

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

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/cinematic-viking-longship-sailing-through-misty-fj.jpg"
              alt="Viking longship"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-balance mb-6">Forjado por el Norte</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
              La auténtica herencia vikinga se encuentra con la artesanía moderna. Descubre joyería, armas y tradiciones
              nórdicas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base">
                <Link href="/shop">Explorar la Colección</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
                <Link href="/combat">Entrena Como un Guerrero</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">El Mercado</h2>
            <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
              Cada pieza cuenta una historia de tradición antigua y artesanía magistral
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              <Link href="/shop?category=jewelry" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/norse-rune-pendant-necklace-on-stone.jpg"
                      alt="Joyería Nórdica"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Gem className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Joyería</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Anillos, torques, colgantes y talismanes rúnicos elaborados con técnicas ancestrales
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=mead" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/traditional-mead-bottles-in-wooden-mead-hall.jpg"
                      alt="Hidromiel"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Wine className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Hidromiel</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Vino de miel tradicional elaborado con recetas nórdicas ancestrales
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=weapons" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/hand-forged-viking-axe-and-knife-on-wooden-table.jpg"
                      alt="Armas"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Sword className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Armas</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Hachas, cuchillos y espadas forjadas a mano para coleccionistas y practicantes
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=leather" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/leather-viking-bracers-and-belt-with-norse-pattern.jpg"
                      alt="Artículos de Cuero"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Artículos de Cuero</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Cinturones, brazaletes, bolsos y piezas de armadura hechas de cuero de calidad
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/viking-combat-training-sword-fighting.jpg"
                      alt="Entrenamiento de Combate"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Clases de Combate</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Entrenamiento en HEMA, combate vikingo y esgrima medieval
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat#workshops" className="group">
                <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback
                      src="/blacksmith-forging-viking-sword-workshop.jpg"
                      alt="Talleres"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Hammer className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-serif font-semibold">Talleres</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Aprende herrería, trabajo en cuero y oficios tradicionales
                    </p>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Elaborado por la Tradición</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  Honramos el legado del pueblo nórdico a través de la artesanía auténtica y la preservación cultural.
                  Cada pieza que creamos te conecta con un linaje milenario de guerreros, artesanos y exploradores.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Desde acero forjado a mano hasta recetas tradicionales de hidromiel, mantenemos los más altos
                  estándares de calidad mientras abrazamos la innovación moderna. Nuestro entrenamiento de combate da
                  vida a técnicas ancestrales para los practicantes de hoy.
                </p>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Descubre Nuestra Historia</Link>
                </Button>
              </div>
              <div className="aspect-[4/3] rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="/viking-blacksmith-forging-metal-in-workshop-with-d.jpg"
                  alt="Artesano en el trabajo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-4">Tesoros Destacados</h2>
            <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
              Nuestras piezas más buscadas, cada una con su propia historia
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  name: "Colgante Yggdrasil",
                  price: "$89",
                  image: "/norse-tree-of-life-pendant-silver-necklace.jpg",
                },
                {
                  name: "Hacha Berserker",
                  price: "$349",
                  image: "/hand-forged-viking-bearded-axe-damascus-steel.jpg",
                },
                {
                  name: "Hidromiel de Odín",
                  price: "$45",
                  image: "/premium-mead-bottle-with-viking-label.jpg",
                },
              ].map((product, i) => (
                <Link key={i} href={`/product/${i + 1}`} className="group">
                  <Card className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                    <div className="aspect-[4/5] relative overflow-hidden">
                      <ImageWithFallback
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold mb-2">{product.name}</h3>
                      <p className="text-primary font-semibold text-xl">{product.price}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/shop">Ver Todos los Productos</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
