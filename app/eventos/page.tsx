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
              {EVENTOS_PROXIMOS.filter((e) => e.destacado).map((evento, idx) => (
                <Card key={idx} className={styles.eventoCard}>
                  <div className={styles.eventoImagen}>
                    <ImageWithFallback
                      src={evento.imagen || "/placeholder.svg"}
                      alt={evento.nombre}
                      className={styles.eventoImg}
                    />
                    <div className={styles.eventoCategoria}>{evento.categoria}</div>
                  </div>
                  <div className={styles.eventoContent}>
                    <h3 className={styles.eventoNombre}>{evento.nombre}</h3>
                    <p className={styles.eventoDescripcion}>{evento.descripcion}</p>

                    <div className={styles.eventoInfo}>
                      <div className={styles.eventoInfoItem}>
                        <Calendar className={styles.eventoIcon} />
                        <span>{evento.fecha}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <MapPin className={styles.eventoIcon} />
                        <span>{evento.ubicacion}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <Users className={styles.eventoIcon} />
                        <span>{evento.capacidad}</span>
                      </div>
                    </div>

                    <div className={styles.eventoFooter}>
                      <span className={styles.eventoPrecio}>{evento.precio}</span>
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
              {EVENTOS_PROXIMOS.filter((e) => !e.destacado).map((evento, idx) => (
                <Card key={idx} className={styles.eventoListCard}>
                  <div className={styles.eventoListImagen}>
                    <ImageWithFallback
                      src={evento.imagen || "/placeholder.svg"}
                      alt={evento.nombre}
                      className={styles.eventoListImg}
                    />
                    <div className={styles.eventoCategoria}>{evento.categoria}</div>
                  </div>
                  <div className={styles.eventoListContent}>
                    <h3 className={styles.eventoListNombre}>{evento.nombre}</h3>
                    <p className={styles.eventoListDescripcion}>{evento.descripcion}</p>

                    <div className={styles.eventoListInfo}>
                      <div className={styles.eventoInfoItem}>
                        <Calendar className={styles.eventoIcon} />
                        <span>{evento.fecha}</span>
                      </div>
                      <div className={styles.eventoInfoItem}>
                        <MapPin className={styles.eventoIcon} />
                        <span>{evento.ubicacion}</span>
                      </div>
                    </div>

                    <div className={styles.eventoListFooter}>
                      <span className={styles.eventoPrecio}>{evento.precio}</span>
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
              {EVENTOS_RECURRENTES.map((evento, idx) => (
                <Card key={idx} className={styles.recurrenteCard}>
                  <div className={styles.recurrenteIcono}>
                    <evento.icono className={styles.recurrenteIcon} />
                  </div>
                  <h3 className={styles.recurrenteNombre}>{evento.nombre}</h3>
                  <p className={styles.recurrenteFrecuencia}>{evento.frecuencia}</p>
                  <p className={styles.recurrenteDescripcion}>{evento.descripcion}</p>
                  <Button variant="outline" className={styles.recurrenteButton}>
                    Unirse
                  </Button>
                </Card>
              ))}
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
