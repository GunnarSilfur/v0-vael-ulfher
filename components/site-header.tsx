"use client"

import Link from "next/link"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useCartStore } from "@/lib/cart-store"
import { CartSidebar } from "@/components/cart-sidebar"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { toggleCart, getTotalItems } = useCartStore()
  const totalItems = getTotalItems()

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-serif font-bold tracking-wider text-primary">VÆL ULFHER</div>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/shop"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Tienda
              </Link>
              <Link
                href="/combat"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Entrenamiento de Combate
              </Link>
              <Link
                href="/eventos"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Eventos
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Nosotros
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Contacto
              </Link>
              <Link
                href="/perfil"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                Mi cuenta
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative" onClick={toggleCart}>
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Carrito de compras</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Abrir menú</span>
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/40">
            <nav className="container px-4 py-4 flex flex-col gap-3">
              <Link
                href="/shop"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Tienda
              </Link>
              <Link
                href="/combat"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Entrenamiento de Combate
              </Link>
              <Link
                href="/eventos"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Eventos
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Nosotros
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Contacto
              </Link>
              <Link
                href="/perfil"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
              >
                Mi cuenta
              </Link>
            </nav>
          </div>
        )}
      </header>

      <CartSidebar />
    </>
  )
}
