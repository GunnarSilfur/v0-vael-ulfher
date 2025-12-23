import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sword, Gem, Wine, Shield, Hammer, Users } from "lucide-react"
import Link from "next/link"
import styles from "./page.module.css"

export default function HomePage() {
  return (
    <div className={styles.container}>
      <SiteHeader />

      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroBackground}>
            <img
              src="/cinematic-viking-longship-sailing-through-misty-fj.jpg"
              alt="Viking longship"
              className={styles.heroImage}
            />
            <div className={styles.heroOverlay} />
          </div>

          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>Forjado por el Norte</h1>
            <p className={styles.heroSubtitle}>
              La auténtica herencia vikinga se encuentra con la artesanía moderna. Descubre joyería, armas y tradiciones
              nórdicas.
            </p>
            <div className={styles.heroButtons}>
              <Button asChild size="lg">
                <Link href="/shop">Explorar la Colección</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/combat">Entrena Como un Guerrero</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className={styles.categoriesSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>El Mercado</h2>
            <p className={styles.sectionSubtitle}>
              Cada pieza cuenta una historia de tradición antigua y artesanía magistral
            </p>

            <div className={styles.categoriesGrid}>
              <Link href="/shop?category=jewelry" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/norse-rune-pendant-necklace-on-stone.jpg" alt="Joyería Nórdica" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Gem className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Joyería</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Anillos, torques, colgantes y talismanes rúnicos elaborados con técnicas ancestrales
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=mead" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/traditional-mead-bottles-in-wooden-mead-hall.jpg" alt="Hidromiel" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Wine className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Hidromiel</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Vino de miel tradicional elaborado con recetas nórdicas ancestrales
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=weapons" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/hand-forged-viking-axe-and-knife-on-wooden-table.jpg" alt="Armas" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Sword className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Armas</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Hachas, cuchillos y espadas forjadas a mano para coleccionistas y practicantes
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/shop?category=leather" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/leather-viking-bracers-and-belt-with-norse-pattern.jpg" alt="Artículos de Cuero" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Shield className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Artículos de Cuero</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Cinturones, brazaletes, bolsos y piezas de armadura hechas de cuero de calidad
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/viking-combat-training-sword-fighting.jpg" alt="Entrenamiento de Combate" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Users className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Clases de Combate</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Entrenamiento en HEMA, combate vikingo y esgrima medieval
                    </p>
                  </div>
                </Card>
              </Link>

              <Link href="/combat#workshops" className={styles.categoryLink}>
                <Card className={styles.categoryCard}>
                  <div className={styles.categoryImage}>
                    <img src="/blacksmith-forging-viking-sword-workshop.jpg" alt="Talleres" />
                  </div>
                  <div className={styles.categoryContent}>
                    <div className={styles.categoryHeader}>
                      <Hammer className={styles.categoryIcon} />
                      <h3 className={styles.categoryTitle}>Talleres</h3>
                    </div>
                    <p className={styles.categoryDescription}>
                      Aprende herrería, trabajo en cuero y oficios tradicionales
                    </p>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className={styles.storySection}>
          <div className={styles.container}>
            <div className={styles.storyGrid}>
              <div>
                <h2 className={styles.storyTitle}>Elaborado por la Tradición</h2>
                <p className={styles.storyText}>
                  Honramos el legado del pueblo nórdico a través de la artesanía auténtica y la preservación cultural.
                  Cada pieza que creamos te conecta con un linaje milenario de guerreros, artesanos y exploradores.
                </p>
                <p className={styles.storyText}>
                  Desde acero forjado a mano hasta recetas tradicionales de hidromiel, mantenemos los más altos
                  estándares de calidad mientras abrazamos la innovación moderna. Nuestro entrenamiento de combate da
                  vida a técnicas ancestrales para los practicantes de hoy.
                </p>
                <Button asChild variant="outline" size="lg">
                  <Link href="/about">Descubre Nuestra Historia</Link>
                </Button>
              </div>
              <div className={styles.storyImage}>
                <img src="/viking-blacksmith-forging-metal-in-workshop-with-d.jpg" alt="Artesano en el trabajo" />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Tesoros Destacados</h2>
            <p className={styles.sectionSubtitle}>Nuestras piezas más buscadas, cada una con su propia historia</p>

            <div className={styles.featuredGrid}>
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
                <Link key={i} href={`/product/${i + 1}`} className={styles.productLink}>
                  <Card className={styles.productCard}>
                    <div className={styles.productImage}>
                      <img src={product.image || "/placeholder.svg"} alt={product.name} />
                    </div>
                    <div className={styles.productContent}>
                      <h3 className={styles.productName}>{product.name}</h3>
                      <p className={styles.productPrice}>{product.price}</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>

            <div className={styles.featuredCta}>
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
