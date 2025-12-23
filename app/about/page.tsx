import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { Shield, Hammer, Heart, Award } from "lucide-react"

const VALUES = [
  {
    icon: Shield,
    title: "Authenticity",
    description:
      "Every piece is crafted using traditional methods and historically accurate techniques passed down through generations.",
  },
  {
    icon: Hammer,
    title: "Craftsmanship",
    description:
      "Our artisans dedicate years to mastering their craft, ensuring each item meets the highest standards of quality.",
  },
  {
    icon: Heart,
    title: "Heritage",
    description:
      "We honor Norse culture and Viking history by preserving ancient traditions and sharing them with the modern world.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "From materials to execution, we never compromise on quality. Each piece is a testament to superior workmanship.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/ancient-viking-settlement-longhouse-at-sunset.jpg"
              alt="Viking heritage"
              fill
              className="opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
          </div>

          <div className="container relative z-10 px-4 mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Nuestra Historia</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Preservando el legado del Norte a través de artesanía auténtica y tradiciones culturales
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold mb-4">Forged by Tradition</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  NORÐR was born from a deep reverence for Viking heritage and Norse mythology. What began as a small
                  workshop in the fjords of Scandinavia has grown into a thriving community of artisans, historians, and
                  martial artists dedicated to keeping ancient traditions alive.
                </p>
              </div>

              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every piece we create—from hand-forged weapons to intricately crafted jewelry—is made using techniques
                  that date back over a thousand years. Our blacksmiths study archaeological finds and historical texts
                  to ensure authenticity in every detail. Our mead follows recipes preserved in the Poetic Edda, and our
                  leatherworkers use tools and methods unchanged since the Viking Age.
                </p>
              </div>

              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  But we're more than just a marketplace. Through our combat training programs and cultural workshops,
                  we invite you to experience Viking culture firsthand. Learn to wield an axe as the Norsemen did, forge
                  your own blade in our smithy, or decode the mysteries of the runes. We believe that history is not
                  just something to study—it's something to live.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-card">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Nuestros Valores</h2>
              <p className="text-muted-foreground">
                Los principios que guían todo lo que creamos y cada experiencia que ofrecemos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {VALUES.map((value, idx) => (
                <Card key={idx} className="p-6 text-center hover:border-primary/50 transition-colors">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmen */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="aspect-[4/5] relative overflow-hidden rounded">
                <ImageWithFallback
                  src="/master-craftsman-forging-viking-sword-in-workshop.jpg"
                  alt="Master craftsman"
                  fill
                />
              </div>

              <div>
                <h2 className="text-4xl font-serif font-bold mb-6">Master Artisans</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our team of craftspeople represents over 150 years of combined experience. Each artisan has dedicated
                  their life to mastering a specific craft—whether it's the art of pattern-welding Damascus steel, the
                  delicate filigree work of Norse jewelry, or the ancient process of brewing traditional mead.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Many of our masters studied under fifth-generation craftspeople in Scandinavia, learning secrets and
                  techniques that have been carefully preserved within families for centuries. When you purchase from
                  NORÐR, you're not just buying a product—you're acquiring a piece of living history, touched by hands
                  that carry forward an unbroken lineage of skill and knowledge.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-card">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Nuestro Viaje</h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2015</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">The Beginning</h3>
                  <p className="text-muted-foreground">
                    Founded in a small workshop in Uppsala, Sweden. Three blacksmiths with a shared passion for Viking
                    history.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2017</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">Expansion</h3>
                  <p className="text-muted-foreground">
                    Added jewelry and leatherworking. Launched our first combat training program with HEMA-certified
                    instructors.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2020</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">Mead Hall Opens</h3>
                  <p className="text-muted-foreground">
                    Established our meadery using traditional Norse brewing methods. Began hosting cultural workshops
                    and historical reenactments.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2025</span>
                </div>
                <div className="flex-1 pl-6">
                  <h3 className="text-xl font-semibold mb-2">Global Community</h3>
                  <p className="text-muted-foreground">
                    Now serving warriors and history enthusiasts worldwide. Over 50 master artisans and instructors in
                    our growing clan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
