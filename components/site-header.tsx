"use client"

import Link from "next/link"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useCartStore } from "@/lib/cart-store"
import { CartSidebar } from "@/components/cart-sidebar"
import styles from "./site-header.module.css"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { toggleCart, getTotalItems } = useCartStore()
  const totalItems = getTotalItems()

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.leftSection}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoText}>VÆL ULFHER</div>
            </Link>

            <nav className={styles.desktopNav}>
              <Link href="/shop" className={styles.navLink}>
                Tienda
              </Link>
              <Link href="/combat" className={styles.navLink}>
                Entrenamiento de Combate
              </Link>
              <Link href="/eventos" className={styles.navLink}>
                Eventos
              </Link>
              <Link href="/about" className={styles.navLink}>
                Nosotros
              </Link>
              <Link href="/contact" className={styles.navLink}>
                Contacto
              </Link>
            </nav>
          </div>

          <div className={styles.rightSection}>
            <Button variant="ghost" size="icon" className={styles.cartButton} onClick={toggleCart}>
              <ShoppingCart className={styles.icon} />
              <span className={styles.srOnly}>Carrito de compras</span>
              {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={styles.mobileMenuButton}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className={styles.icon} /> : <Menu className={styles.icon} />}
              <span className={styles.srOnly}>Abrir menú</span>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            <nav className={styles.mobileNav}>
              <Link href="/shop" className={styles.navLink}>
                Tienda
              </Link>
              <Link href="/combat" className={styles.navLink}>
                Entrenamiento de Combate
              </Link>
              <Link href="/eventos" className={styles.navLink}>
                Eventos
              </Link>
              <Link href="/about" className={styles.navLink}>
                Nosotros
              </Link>
              <Link href="/contact" className={styles.navLink}>
                Contacto
              </Link>
            </nav>
          </div>
        )}
      </header>

      <CartSidebar />
    </>
  )
}
