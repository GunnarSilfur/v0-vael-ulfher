'use client'

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { Users, Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"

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

const CLASSES = [
  {
    name: "Fundamentos de Combate Vikingo",
    level: "Principiante",
    duration: "2 horas",
    price: "$0,00",
    schedule: "Sábados 2 de enero, 10:00",
    description:
      "Aprende los conceptos básicos de técnicas de combate de la era vikinga incluyendo trabajo con hachas, tácticas de escudo y posiciones de combate históricas.",
    image: "/viking-combat-beginner-class-shield-training.jpg",
  },
  {
    name: "HEMA Espada Larga",
    level: "Intermedio",
    duration: "2 horas",
    price: "$0,00",
    schedule: "Sábados 9 de enero, 10:00",
    description:
      "Técnicas de Artes Marciales Históricas Europeas basadas en manuales de combate medieval y tratados antiguos.",
    image: "/hema-longsword-sparring-training.jpg",
  },
  {
    name: "Combate con Hacha y Escudo",
    level: "Intermedio",
    duration: "2 horas",
    price: "$0,00",
    schedule: "Sábados 16 de enero, 10:00",
    description:
      "Domina el icónico estilo de combate vikingo combinando hacha barbada y escudo redondo en escenarios de combate auténticos.",
    image: "/viking-axe-shield-combat-training.jpg",
  },
  {
    name: "Esgrima Medieval",
    level: "Todos los Niveles",
    duration: "2 horas",
    price: "$0,00",
    schedule: "Sábados 23 de enero, 10:00",
    description:
      "Entrenamiento integral de espada cubriendo espada de armar, messer y técnicas de sable de varias tradiciones medievales.",
    image: "/medieval-sword-combat-class.jpg",
  },
]

const INSTRUCTORS = [
  {
    name: "Erik Thorsson",
    title: "Instructor Principal - Combate Vikingo",
    bio: "Más de 20 años de experiencia en combate histórico con certificaciones en HEMA y artes marciales de era vikinga. Luchador competitivo anterior en torneos internacionales.",
    image: "/instructor-erik-viking-warrior.jpg",
  },
  {
    name: "Astrid Halvorsen",
    title: "Especialista HEMA",
    bio: "Instructora maestra en Artes Marciales Históricas Europeas. Doctorado en historia medieval con enfoque en tratados de combate. 15 años de experiencia docente.",
    image: "/instructor-astrid-female-warrior.jpg",
  },
  {
    name: "Magnus Andersen",
    title: "Maestro de Armas",
    bio: "Herrero experto e instructor de combate. Especializado en entrenamiento de armas históricamente precisas y técnicas tradicionales de forja.",
    image: "/instructor-magnus-blacksmith.jpg",
  },
]

const WORKSHOPS = [
  {
    name: "Herrería: Forja un Cuchillo",
    duration: "Día Completo (8 horas)",
    price: "$350",
    description:
      "Aprende herrería tradicional y forja tu propio cuchillo Seax estilo vikingo desde acero en bruto bajo supervisión experta.",
    image: "/blacksmith-workshop-forging-knife.jpg",
  },
  {
    name: "Trabajo en Cuero: Crea un Cinturón",
    duration: "4 horas",
    price: "$125",
    description: "Crea tu propio cinturón de cuero estilo medieval con diseños grabados a mano y hebilla de bronce personalizada.",
    image: "/leatherworking-workshop-crafting-belt.jpg",
  },
  {
    name: "Talla de Runas y Mitología Nórdica",
    duration: "3 horas",
    price: "$85",
    description: "Aprende el alfabeto rúnico Elder Futhark, talla tu propio conjunto de runas y explora la cosmología nórdica.",
    image: "/rune-carving-workshop-elder-futhark.jpg",
  },
  {
    name: "Pintura de Escudos y Decoración",
    duration: "4 horas",
    price: "$115",
    description: "Diseña y pinta tu propio escudo redondo vikingo con patrones auténticos y técnicas históricas.",
    image: "/shield-painting-workshop-viking-designs.jpg",
  },
]

export default function CombatPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/viking-warriors-training-combat-in-forest.jpg"
              alt="Entrenamiento de combate"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Entrena Como un Guerrero</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
              Domina técnicas de combate históricas a través de HEMA, combate vikingo y artes marciales medievales
            </p>
            <Button asChild size="lg" className="text-base">
              <Link href="#classes">Ver Horario de Clases</Link>
            </Button>
          </div>
        </section>

        {/* Classes */}
        <section id="classes" className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Clases de Combate</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                De principiante a avanzado, aprende auténticas técnicas de combate históricas en un ambiente seguro y estructurado
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {CLASSES.map((cls, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <ImageWithFallback src={cls.image || "/placeholder.svg"} alt={cls.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-sm rounded">
                      {cls.level}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{cls.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cls.description}</p>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{cls.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{cls.schedule}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-primary">{cls.price}</span>
                      <Button>Reservar Clase</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Instructors */}
        <section className="py-20">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Conoce a tus Instructores</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Aprende de maestros experimentados que han dedicado sus vidas a las artes marciales históricas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {INSTRUCTORS.map((instructor, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <ImageWithFallback
                      src={instructor.image || "/placeholder.svg"}
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">{instructor.name}</h3>
                    <p className="text-sm text-primary mb-3">{instructor.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{instructor.bio}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Workshops */}
        <section id="workshops" className="py-20 bg-card">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Talleres y Experiencias</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Talleres inmersivos prácticos donde creas artesanías y artefactos auténticos de la era vikinga
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {WORKSHOPS.map((workshop, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <ImageWithFallback
                      src={workshop.image || "/placeholder.svg"}
                      alt={workshop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{workshop.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{workshop.description}</p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Clock className="h-4 w-4" />
                      <span>{workshop.duration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-primary">{workshop.price}</span>
                      <Button>Reservar Lugar</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-20">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold">Ubicación</h3>
                    </div>
                    <p className="text-muted-foreground mb-2">Sala de Entrenamiento de Herencia Vikinga</p>
                    <p className="text-muted-foreground">Jardín del Edén</p>
                    <p className="text-muted-foreground mb-4">Ciudad Universitaria</p>
                    <Button variant="outline" asChild>
                      <Link href="/contact">Obtener Indicaciones</Link>
                    </Button>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold">Qué Traer</h3>
                    </div>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Ropa atlética cómoda</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Botella de agua y toalla</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Todo equipo de entrenamiento proporcionado</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Primera clase gratis para estudiantes nuevos</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
