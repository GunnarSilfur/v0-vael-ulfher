import Link from "next/link"
import styles from "./site-footer.module.css"

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <div className={styles.logo}>VÆL ULFHER</div>
            <p className={styles.description}>
              Artesanía vikinga auténtica y herencia nórdica para el guerrero moderno.
            </p>
          </div>

          <div>
            <h3 className={styles.heading}>Tienda</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/shop?category=jewelry" className={styles.link}>
                  Joyería
                </Link>
              </li>
              <li>
                <Link href="/shop?category=mead" className={styles.link}>
                  Hidromiel
                </Link>
              </li>
              <li>
                <Link href="/shop?category=weapons" className={styles.link}>
                  Armas
                </Link>
              </li>
              <li>
                <Link href="/shop?category=leather" className={styles.link}>
                  Artículos de Cuero
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Experiencia</h3>
            <ul className={styles.list}>
              <li>
                <Link href="/combat" className={styles.link}>
                  Clases de Combate
                </Link>
              </li>
              <li>
                <Link href="/combat#workshops" className={styles.link}>
                  Talleres
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>
                  Nuestra Historia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={styles.heading}>Únete al Clan</h3>
            <p className={styles.newsletterText}>Suscríbete para ofertas exclusivas y sabiduría nórdica.</p>
            <form className={styles.form}>
              <input type="email" placeholder="Tu correo electrónico" className={styles.input} />
              <button className={styles.button}>Unirse</button>
            </form>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; 2025 VÆL ULFHER. Todos los derechos reservados.</p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy" className={styles.link}>
              Privacidad
            </Link>
            <Link href="/terms" className={styles.link}>
              Términos
            </Link>
            <Link href="/contact" className={styles.link}>
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
