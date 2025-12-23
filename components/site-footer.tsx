import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-serif font-bold text-primary mb-4">NORÐR</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Authentic Viking craftsmanship and Norse heritage for the modern warrior.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/shop?category=jewelry"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Jewelry
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=mead"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Mead
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=weapons"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Weapons
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=leather"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Leather Goods
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Experience</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/combat" className="text-muted-foreground hover:text-foreground transition-colors">
                  Combat Classes
                </Link>
              </li>
              <li>
                <Link
                  href="/combat#workshops"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Join the Clan</h3>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for exclusive offers and Norse wisdom.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-input border border-border rounded text-sm"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded text-sm font-medium hover:bg-primary/90 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2025 NORÐR. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
