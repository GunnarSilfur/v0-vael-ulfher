// Tipos y utilidades compartidas para los productos almacenados en Supabase (tabla "Products").

export type Category = "all" | "equipment" | "jewelry" | "notebooks" | "mead"
export type Material = "silver" | "gold" | "steel" | "leather" | "bronze" | "other"

export interface ProductSpec {
  label: string
  value: string
}

export interface DBProduct {
  id: number
  name: string | null
  price: number | null
  description: string | null
  lore: string | null
  img_url: string | null
  images_url: string[] | null
  stock: number | null
  category: Category | null
  material: Material | null
  specs: ProductSpec[] | null
  inStock: boolean | null
  requiresAgeVerification: boolean | null
  handcrafted: boolean | null
  created_at: string
}

export const PRODUCT_COLUMNS =
  "id, name, price, description, lore, img_url, images_url, stock, category, material, specs, inStock, requiresAgeVerification, handcrafted, created_at"

export const CATEGORY_LABELS: Record<Category, string> = {
  all: "Todos",
  equipment: "Equipamiento",
  jewelry: "Joyería",
  notebooks: "Cuadernos",
  mead: "Hidromiel",
}

export const MATERIAL_LABELS: Record<Material, string> = {
  silver: "Plata",
  gold: "Oro",
  steel: "Acero",
  leather: "Cuero",
  bronze: "Bronce",
  other: "Otro",
}

/** Devuelve la lista de imágenes de un producto, con respaldo a img_url. */
export function getProductImages(product: Pick<DBProduct, "images_url" | "img_url">): string[] {
  const images = (product.images_url ?? []).filter(Boolean) as string[]
  if (images.length > 0) return images
  if (product.img_url) return [product.img_url]
  return ["/placeholder.svg"]
}

/** Indica si el producto puede comprarse. */
export function isPurchasable(product: Pick<DBProduct, "inStock" | "stock">): boolean {
  if (product.inStock === false) return false
  if (typeof product.stock === "number" && product.stock <= 0) return false
  return true
}
