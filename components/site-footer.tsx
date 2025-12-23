import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card mt-auto">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-serif font-bold tracking-wider text-primary mb-3">VÆL ULFHER</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Artesanía vikinga auténtica y herencia nórdica para el guerrero moderno.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Tienda</h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/shop?category=jewelry"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Joyería
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=mead"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Hidromiel
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=weapons"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Armas
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=leather"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Artículos de Cuero
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Experiencia</h3>
            <ul className="space-y-2.5">
              <li>
                <Link href="/combat" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Clases de Combate
                </Link>
              </li>
              <li>
                <Link
                  href="/combat#workshops"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Talleres
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Nuestra Historia
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Únete al Clan</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Suscríbete para ofertas exclusivas y sabiduría nórdica.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-3 py-2 text-sm rounded bg-input border border-border focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <button className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors">
                Unirse
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">&copy; 2025 VÆL ULFHER. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacidad
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Términos
            </Link>
            <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
