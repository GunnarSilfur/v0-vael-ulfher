import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { Shield, Hammer, Heart, Award } from "lucide-react"

const VALUES = [
  {
    icon: Shield,
    title: "Autenticidad",
    description:
      "Cada pieza está elaborada usando métodos tradicionales y técnicas históricamente precisas transmitidas a través de generaciones.",
  },
  {
    icon: Hammer,
    title: "Artesanía",
    description:
      "Nuestros artesanos dedican años a dominar su oficio, asegurando que cada artículo cumpla con los más altos estándares de calidad.",
  },
  {
    icon: Heart,
    title: "Herencia",
    description:
      "Honramos la cultura nórdica e historia vikinga preservando tradiciones antiguas y compartiéndolas con el mundo moderno.",
  },
  {
    icon: Award,
    title: "Excelencia",
    description:
      "Desde los materiales hasta la ejecución, nunca comprometemos la calidad. Cada pieza es un testamento de la maestría superior.",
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
            <img
              src="/ancient-viking-settlement-longhouse-at-sunset.jpg"
              alt="Herencia vikinga"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
          </div>

          <div className="relative z-10 flex items-center justify-center min-h-[400px]">
            <div className="container px-4 text-center mx-auto">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Nuestra Historia</h1>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto">
                Preservando el legado del Norte a través de artesanía auténtica y tradiciones culturales
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold mb-4">Forjado por la Tradición</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  NORÐR nació de una profunda reverencia por la herencia vikinga y la mitología nórdica. Lo que comenzó como un pequeño
                  taller en los fiordos de Escandinavia se ha convertido en una floreciente comunidad de artesanos, historiadores y
                  artistas marciales dedicados a mantener vivas las tradiciones antiguas.
                </p>
              </div>

              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Cada pieza que creamos—desde armas forjadas a mano hasta joyería intrincadamente elaborada—se hace usando técnicas
                  que se remontan a más de mil años atrás. Nuestros herreros estudian hallazgos arqueológicos y textos históricos
                  para asegurar autenticidad en cada detalle. Nuestro hidromiel sigue recetas preservadas en la Edda Poética, y nuestros
                  trabajadores del cuero utilizan herramientas y métodos sin cambios desde la Era Vikinga.
                </p>
              </div>

              <div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Pero somos más que solo un mercado. A través de nuestros programas de entrenamiento de combate y talleres culturales,
                  te invitamos a experimentar la cultura vikinga de primera mano. Aprende a manejar un hacha como lo hicieron los nórdicos, forja
                  tu propia espada en nuestra herrería, o descodifica los misterios de las runas. Creemos que la historia no es
                  solo algo que estudiar—es algo que vivir.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Nuestros Valores</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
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
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div className="aspect-[4/5] relative overflow-hidden rounded">
                <img
                  src="/master-craftsman-forging-viking-sword-in-workshop.jpg"
                  alt="Maestro artesano"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="text-4xl font-serif font-bold mb-6">Maestros Artesanos</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Nuestro equipo de artesanos representa más de 150 años de experiencia combinada. Cada artesano ha dedicado
                  su vida a dominar un oficio específico—ya sea el arte del tejido patrónico en acero Damasco, el delicado trabajo
                  de filigrana de joyería nórdica, o el antiguo proceso de elaboración de hidromiel tradicional.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Muchos de nuestros maestros estudiaron bajo artesanos de quinta generación en Escandinavia, aprendiendo secretos y
                  técnicas que han sido cuidadosamente preservados dentro de familias durante siglos. Cuando compras en
                  NORÐR, no solo estás comprando un producto—estás adquiriendo un pedazo de historia viviente, tocado por manos
                  que llevan adelante un linaje ininterrumpido de habilidad y conocimiento.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Nuestro Viaje</h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2015</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">El Comienzo</h3>
                  <p className="text-muted-foreground">
                    Fundado en un pequeño taller en Upsala, Suecia. Tres herreros con una pasión compartida por la historia vikinga.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2017</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">Expansión</h3>
                  <p className="text-muted-foreground">
                    Agregamos joyería y trabajo en cuero. Lanzamos nuestro primer programa de entrenamiento de combate con
                    instructores certificados en HEMA.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2020</span>
                </div>
                <div className="flex-1 border-l-2 border-primary/30 pl-6 pb-8">
                  <h3 className="text-xl font-semibold mb-2">Abre la Sala de Hidromiel</h3>
                  <p className="text-muted-foreground">
                    Establecimos nuestra destilería usando métodos tradicionales de elaboración nórdica. Comenzamos a organizar talleres
                    culturales y recreaciones históricas.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-2xl font-serif font-bold text-primary">2025</span>
                </div>
                <div className="flex-1 pl-6">
                  <h3 className="text-xl font-semibold mb-2">Comunidad Global</h3>
                  <p className="text-muted-foreground">
                    Ahora servimos a guerreros y entusiastas de la historia en todo el mundo. Más de 50 maestros artesanos e instructores
                    en nuestro clan en crecimiento.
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
