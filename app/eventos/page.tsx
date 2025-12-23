import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageWithFallback } from "@/components/image-with-fallback"
import { Calendar, MapPin, Users, Sword, Flame } from "lucide-react"

const EVENTOS_PROXIMOS = [
  {
    nombre: "Festival de Invierno Vikingo",
    fecha: "15-17 de Diciembre, 2024",
    ubicacion: "Valle de los Ancestros, Uppsala",
    categoria: "Festival",
    imagen: "/festival-vikingo-invierno-mercado-nevado.jpg",
    descripcion:
      "Celebra el solsticio de invierno con tres días de festejos nórdicos: mercado artesanal, banquetes con hidromiel, música tradicional y recreaciones históricas.",
    precio: "€35 (Pase completo)",
    capacidad: "500 asistentes",
    destacado: true,
  },
  {
    nombre: "Torneo de Combate: Hachas y Escudos",
    fecha: "8 de Enero, 2025",
    ubicacion: "Arena de Entrenamiento VÆL ULFHER",
    categoria: "Competición",
    imagen: "/torneo-combate-vikingo-arena.jpg",
    descripcion:
      "Competición de combate histórico con hachas y escudos. Categorías principiante, intermedio y avanzado. Premios en oro y armas forjadas a mano.",
    precio: "€20 entrada / €50 participación",
    capacidad: "30 competidores, 200 espectadores",
    destacado: true,
  },
  {
    nombre: "Noche de Sagas y Leyendas",
    fecha: "20 de Enero, 2025",
    ubicacion: "Salón del Hidromiel",
    categoria: "Cultural",
    imagen: "/noche-sagas-vikingos-hoguera.jpg",
    descripcion:
      "Una noche íntima alrededor del fuego escuchando las antiguas sagas nórdicas narradas por expertos en mitología. Incluye degustación de hidromiel.",
    precio: "€25",
    capacidad: "60 asistentes",
    destacado: false,
  },
  {
    nombre: "Taller: Forja tu Propia Espada",
    fecha: "3-4 de Febrero, 2025",
    ubicacion: "Forja de Magnus",
    categoria: "Taller",
    imagen: "/taller-forja-espada-vikinga-fuego.jpg",
    descripcion:
      "Experiencia de dos días forjando tu propia espada vikinga desde el acero bruto. Aprende técnicas ancestrales de herrería con el maestro Magnus.",
    precio: "€450 (Incluye materiales)",
    capacidad: "8 participantes",
    destacado: true,
  },
  {
    nombre: "Mercado Vikingo Primaveral",
    fecha: "15-16 de Marzo, 2025",
    ubicacion: "Plaza del Pueblo Antiguo",
    categoria: "Mercado",
    imagen: "/mercado-vikingo-primavera-tiendas.jpg",
    descripcion:
      "Mercado tradicional con artesanos de toda Escandinavia. Joyería, armas, cuero, textiles, alimentos y más. Demostraciones en vivo de oficios antiguos.",
    precio: "Entrada gratuita",
    capacidad: "Ilimitado",
    destacado: false,
  },
  {
    nombre: "Ritual del Equinoccio de Primavera",
    fecha: "21 de Marzo, 2025",
    ubicacion: "Círculo de Piedras Sagradas",
    categoria: "Ceremonia",
    imagen: "/ritual-equinoccio-circulo-piedras.jpg",
    descripcion:
      "Celebración del renacimiento de la luz con rituales tradicionales nórdicos, ofrendas a los dioses y música ritual. Evento familiar y respetuoso.",
    precio: "€15",
    capacidad: "100 asistentes",
    destacado: false,
  },
]

const EVENTOS_RECURRENTES = [
  {
    nombre: "Banquete de Guerreros",
    frecuencia: "Primer viernes de cada mes",
    descripcion:
      "Cena comunal estilo vikingo con hidromiel, carne asada y camaradería. Música en vivo y narración de historias.",
    icono: Flame,
  },
  {
    nombre: "Entrenamiento Abierto",
    frecuencia: "Todos los domingos, 10:00-14:00",
    descripcion:
      "Sesión de combate y entrenamiento abierta a todos los niveles. Trae tu propio equipo o usa el nuestro.",
    icono: Sword,
  },
  {
    nombre: "Círculo de Artesanos",
    frecuencia: "Miércoles alternos, 18:00-21:00",
    descripcion:
      "Reúnete con artesanos locales para compartir técnicas, trabajar en proyectos y aprender oficios antiguos.",
    icono: Users,
  },
]

export default function EventosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <ImageWithFallback
              src="/festival-vikingo-celebracion-hoguera-noche.jpg"
              alt="Festival vikingo"
              fill
              className="opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          </div>

          <div className="container relative z-10 px-4 mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Eventos y Celebraciones</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto">
              Únete a nuestra comunidad en festivales, torneos, talleres y ceremonias que honran la cultura nórdica
            </p>
            <Button size="lg" className="mt-6">
              Ver Calendario Completo
            </Button>
          </div>
        </section>

        {/* Eventos Destacados */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Próximos Eventos Destacados</h2>
              <p className="text-muted-foreground">
                Experiencias únicas que no te puedes perder. Cupos limitados, reserva con anticipación
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {EVENTOS_PROXIMOS.filter((e) => e.destacado).map((evento, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-video relative overflow-hidden">
                    <ImageWithFallback src={evento.imagen || "/placeholder.svg"} alt={evento.nombre} fill />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-sm rounded">
                      {evento.categoria}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-bold mb-3">{evento.nombre}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{evento.descripcion}</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{evento.fecha}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{evento.ubicacion}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>{evento.capacidad}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-primary font-semibold">{evento.precio}</span>
                      <Button>Reservar Ahora</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Todos los Eventos */}
        <section className="py-20 bg-card/50">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Todos los Eventos Próximos</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {EVENTOS_PROXIMOS.filter((e) => !e.destacado).map((evento, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <ImageWithFallback src={evento.imagen || "/placeholder.svg"} alt={evento.nombre} fill />
                    <div className="absolute top-3 left-3 px-2 py-1 bg-primary text-primary-foreground text-xs rounded">
                      {evento.categoria}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{evento.nombre}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {evento.descripcion}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar className="h-3 w-3 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{evento.fecha}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <MapPin className="h-3 w-3 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground line-clamp-1">{evento.ubicacion}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className="text-sm text-primary font-semibold">{evento.precio}</span>
                      <Button variant="outline" size="sm">
                        Más Info
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Eventos Recurrentes */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Eventos Recurrentes</h2>
              <p className="text-muted-foreground">Actividades regulares de nuestra comunidad. Todos son bienvenidos</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {EVENTOS_RECURRENTES.map((evento, idx) => (
                <Card
                  key={idx}
                  className="p-6 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                    <evento.icono className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{evento.nombre}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{evento.frecuencia}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{evento.descripcion}</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Unirse
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-card/50">
          <div className="container px-4 mx-auto">
            <Card className="max-w-4xl mx-auto p-8 md:p-12 text-center bg-gradient-to-br from-card to-primary/5 border-primary/20">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Organiza tu Evento Privado</h2>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
                ¿Quieres celebrar un cumpleaños, despedida de soltero o evento corporativo único? Podemos crear una
                experiencia vikinga personalizada para tu grupo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg">Consultar Disponibilidad</Button>
                <Button size="lg" variant="outline">
                  Ver Paquetes
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
