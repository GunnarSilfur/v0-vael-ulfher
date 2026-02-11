import { NextResponse, type NextRequest } from "next/server"

const protectedRoutes = ["/perfil", "/checkout", "/admin"]
const protectedApiRoutes = ["/api/cart", "/api/orders", "/api/favorites"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isProtectedPage = protectedRoutes.some((route) => pathname.startsWith(route))
  const isProtectedApi = protectedApiRoutes.some((route) => pathname.startsWith(route))

  if (!isProtectedPage && !isProtectedApi) {
    return NextResponse.next()
  }

  const accessToken = request.cookies.get("sb-access-token")?.value

  if (!accessToken) {
    if (isProtectedApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const loginUrl = new URL("/auth/login", request.url)
    loginUrl.searchParams.set("error", "Debes iniciar sesión")
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/perfil/:path*", "/checkout/:path*", "/admin/:path*", "/api/cart/:path*", "/api/orders/:path*", "/api/favorites/:path*"],
}
