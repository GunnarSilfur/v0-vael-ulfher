"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import { Calendar, MapPin, Users, Sword, Flame } from "lucide-react"
import styles from "./page.module.css"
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

// Función helper para validar si un evento está en el pasado
function isEventPassed(eventDate: string): boolean {
  const now = new Date()
  const event = new Date(eventDate)
  return event < now
}

const UPCOMING_EVENTS = [
  {
    name: "Festival de Invierno Vikingo",
    startDate: "2025-12-24",
    endDate: "2025-12-24",
    location: "Valle de los Ancestros, Uppsala",
    category: "Festival",
    image: "/festival-vikingo-invierno-mercado-nevado.jpg",
    description:
      "Celebra el solsticio de invierno con tres días de festejos nórdicos: mercado artesanal, banquetes con hidromiel, música tradicional y recreaciones históricas.",
    price: "€35 (Pase completo)",
    capacity: "500 asistentes",
    featured: true,
  },
  {
    name: "Torneo de Combate: Hachas y Escudos",
    startDate: "2026-01-10",
    endDate: "2026-01-10",
    location: "Arena de Entrenamiento VÆL ULFHER",
    category: "Competición",
    image: "/torneo-combate-vikingo-arena.jpg",
    description:
      "Competición de combate histórico con hachas y escudos. Categorías principiante, intermedio y avanzado. Premios en oro y armas forjadas a mano.",
    price: "€20 entrada / €50 participación",
    capacity: "30 competidores, 200 espectadores",
    featured: true,
  },
  {
    name: "Noche de Sagas y Leyendas",
    startDate: "2026-01-25",
    endDate: "2026-01-25",
    location: "Salón del Hidromiel",
    category: "Cultural",
    image: "/noche-sagas-vikingos-hoguera.jpg",
    description:
      "Una noche íntima alrededor del fuego escuchando las antiguas sagas nórdicas narradas por expertos en mitología. Incluye degustación de hidromiel.",
    price: "€25",
    capacity: "60 asistentes",
    featured: false,
  },
  {
    name: "Taller: Forja tu Propia Espada",
    startDate: "2026-02-07",
    endDate: "2026-02-08",
    location: "Forja de Magnus",
    category: "Taller",
    image: "/taller-forja-espada-vikinga-fuego.jpg",
    description:
      "Experiencia de dos días forjando tu propia espada vikinga desde el acero bruto. Aprende técnicas ancestrales de herrería con el maestro Magnus.",
    price: "€450 (Incluye materiales)",
    capacity: "8 participantes",
    featured: true,
  },
  {
    name: "Mercado Vikingo Primaveral",
    startDate: "2026-03-20",
    endDate: "2026-03-21",
    location: "Plaza del Pueblo Antiguo",
    category: "Mercado",
    image: "/mercado-vikingo-primavera-tiendas.jpg",
    description:
      "Mercado tradicional con artesanos de toda Escandinavia. Joyería, armas, cuero, textiles, alimentos y más. Demostraciones en vivo de oficios antiguos.",
    price: "Entrada gratuita",
    capacity: "Ilimitado",
    featured: false,
  },
  {
    name: "Ritual del Equinoccio de Primavera",
    startDate: "2026-03-25",
    endDate: "2026-03-25",
    location: "Círculo de Piedras Sagradas",
    category: "Ceremonia",
    image: "/ritual-equinoccio-circulo-piedras.jpg",
    description:
      "Celebración del renacimiento de la luz con rituales tradicionales nórdicos, ofrendas a los dioses y música ritual. Evento familiar y respetuoso.",
    price: "€15",
    capacity: "100 asistentes",
    featured: false,
  },
]

const RECURRING_EVENTS = [
  {
    name: "Banquete de Guerreros",
    frequency: "Primer viernes de cada mes",
    description:
      "Cena comunal estilo vikingo con hidromiel, carne asada y camaradería. Música en vivo y narración de historias.",
    icon: Flame,
  },
  {
    name: "Entrenamiento Abierto",
    frequency: "Todos los domingos, 10:00-14:00",
    description:
      "Sesión de combate y entrenamiento abierta a todos los niveles. Trae tu propio equipo o usa el nuestro.",
    icon: Sword,
  },
  {
    name: "Círculo de Artesanos",
    frequency: "Miércoles alternos, 18:00-21:00",
    description:
      "Reúnete con artesanos locales para compartir técnicas, trabajar en proyectos y aprender oficios antiguos.",
    icon: Users,
  },
]

export default function EventosPage() {
  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroImage}>
            <ImageWithFallback
              src="/festival-vikingo-celebracion-hoguera-noche.jpg"
              alt="Festival vikingo"
              className={styles.heroImg}
            />
            <div className={styles.heroOverlay} />
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Eventos y Celebraciones</h1>
            <p className={styles.heroSubtitle}>
              Únete a nuestra comunidad en festivales, torneos, talleres y ceremonias que honran la cultura nórdica
            </p>
            <Button size="lg" className={styles.heroButton}>
              Ver Calendario Completo
            </Button>
          </div>
        </section>

        {/* Eventos Destacados */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Próximos Eventos Destacados</h2>
              <p className={styles.sectionSubtitle}>
                Experiencias únicas que no te puedes perder. Cupos limitados, reserva con anticipación
              </p>
            </div>

            <div className={styles.eventosGrid}>
              {UPCOMING_EVENTS.filter((e) => e.featured && !isEventPassed(e.startDate)).map((evento, idx) => (
                <Card key={idx} className={styles.eventoCard}>
                  <div className={styles.eventoImagen}>
                    <ImageWithFallback
                      src={evento.image || "/placeholder.svg"}
                      alt={evento.name}
                      className={styles.eventoImg}
                    />
                    <div className={styles.eventoCategoria}>{evento.category}</div>
                  </div>
                  <div className={styles.eventoContent}>
                    <h3 className={styles.eventoNombre}>{evento.name}</h3>
                    <p className={styles.eventoDescripcion}>{evento.description}</p>

                    <div className={styles.eventoInfo}>
                      <div className={styles.eventoInfoItem}>
                        <Calendar className={styles.eventoIcon} />
                        <span>{evento.startDate}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <MapPin className={styles.eventoIcon} />
                        <span>{evento.location}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <Users className={styles.eventoIcon} />
                        <span>{evento.capacity}</span>
                      </div>
                    </div>

                    <div className={styles.eventoFooter}>
                      <span className={styles.eventoPrecio}>{evento.price}</span>
                      <Button>Reservar Ahora</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Todos los Eventos */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Todos los Eventos Próximos</h2>
            </div>

            <div className={styles.eventosListGrid}>
              {UPCOMING_EVENTS.filter((e) => !e.featured && !isEventPassed(e.startDate)).map((evento, idx) => (
                <Card key={idx} className={styles.eventoListCard}>
                  <div className={styles.eventoListImagen}>
                    <ImageWithFallback
                      src={evento.image || "/placeholder.svg"}
                      alt={evento.name}
                      className={styles.eventoListImg}
                    />
                    <div className={styles.eventoCategoria}>{evento.category}</div>
                  </div>
                  <div className={styles.eventoListContent}>
                    <h3 className={styles.eventoListNombre}>{evento.name}</h3>
                    <p className={styles.eventoListDescripcion}>{evento.description}</p>

                    <div className={styles.eventoListInfo}>
                      <div className={styles.eventoInfoItem}>
                        <Calendar className={styles.eventoIcon} />
                        <span>{evento.startDate}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <MapPin className={styles.eventoIcon} />
                        <span>{evento.location}</span>
                      </div>
                    </div>

                    <div className={styles.eventoListFooter}>
                      <span className={styles.eventoPrecio}>{evento.price}</span>
                      <Button variant="outline">Más Info</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Eventos Recurrentes */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Eventos Recurrentes</h2>
              <p className={styles.sectionSubtitle}>
                Actividades regulares de nuestra comunidad. Todos son bienvenidos
              </p>
            </div>

            <div className={styles.recurrentesGrid}>
              {RECURRING_EVENTS.map((evento, idx) => (
                <Card key={idx} className={styles.recurrenteCard}>
                  <div className={styles.recurrenteIcono}>
                    <evento.icon className={styles.recurrenteIcon} />
                  </div>
                  <h3 className={styles.recurrenteNombre}>{evento.name}</h3>
                  <p className={styles.recurrenteFrecuencia}>{evento.frequency}</p>
                  <p className={styles.recurrenteDescripcion}>{evento.description}</p>
                  <Button variant="outline" className={styles.recurrenteButton}>
                    Unirse
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Eventos Pasados */}
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Eventos Pasados</h2>
              <p className={styles.sectionSubtitle}>
                Revive los momentos memorables de nuestras celebraciones anteriores
              </p>
            </div>

            <div className={styles.eventosListGrid}>
              {UPCOMING_EVENTS.filter((e) => isEventPassed(e.startDate)).length > 0 ? (
                UPCOMING_EVENTS.filter((e) => isEventPassed(e.startDate)).map((evento, idx) => (
                  <Card key={idx} className={styles.eventoListCard}>
                    <div className={styles.eventoListImagen}>
                      <ImageWithFallback
                        src={evento.image || "/placeholder.svg"}
                        alt={evento.name}
                        className={styles.eventoListImg}
                      />
                      <div className={styles.eventoCategoria}>Pasado</div>
                    </div>
                    <div className={styles.eventoListContent}>
                      <h3 className={styles.eventoListNombre}>{evento.name}</h3>
                      <p className={styles.eventoListDescripcion}>{evento.description}</p>

                      <div className={styles.eventoListInfo}>
                        <div className={styles.eventoInfoItem}>
                          <Calendar className={styles.eventoIcon} />
                          <span>{evento.startDate} - {evento.endDate}</span>
                        </div>
                        <div className={styles.eventoInfoItem}>
                          <MapPin className={styles.eventoIcon} />
                          <span>{evento.location}</span>
                        </div>
                      </div>

                      <div className={styles.eventoListFooter}>
                        <span className={styles.eventoPrecio}>{evento.price}</span>
                        <Button variant="outline">Ver Galería</Button>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <div className={styles.noEventos}>
                  <p>No hay eventos pasados registrados</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.ctaSection}>
          <div className={styles.container}>
            <Card className={styles.ctaCard}>
              <div className={styles.ctaContent}>
                <h2 className={styles.ctaTitle}>Organiza tu Evento Privado</h2>
                <p className={styles.ctaText}>
                  ¿Quieres celebrar un cumpleaños, despedida de soltero o evento corporativo único? Podemos crear una
                  experiencia vikinga personalizada para tu grupo.
                </p>
                <div className={styles.ctaButtons}>
                  <Button size="lg">Consultar Disponibilidad</Button>
                  <Button size="lg" variant="outline">
                    Ver Paquetes
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
