"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"
import { ImageErrorIcon } from "@/components/image-error-icon"
import Link from "next/link"
import { useState } from "react"
import { ChevronLeft } from "lucide-react"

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

export default function TermsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <SiteHeader />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden border-b border-border/40">
                    <div className="absolute inset-0 z-0">
                        <ImageWithFallback
                            src="/cinematic-viking-longship-sailing-through-misty-fj.jpg"
                            alt="Términos y Condiciones"
                            className="w-full h-full object-cover opacity-20"
                        />
                    </div>
                    <div className="relative z-10 flex items-center justify-center min-h-[300px]">
                        <div className="container px-4 text-center mx-auto">
                            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">Términos y Condiciones</h1>
                            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                                Conoce los términos bajo los cuales operamos como guardianes de la tradición nórdica
                            </p>
                        </div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="py-12">
                    <div className="container w-full max-w-4xl mx-auto px-4">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Volver al inicio
                        </Link>

                        <div className="space-y-8">
                            {/* Last Updated */}
                            <div className="text-sm text-muted-foreground border-l-4 border-primary pl-4">
                                <p>Última actualización: 24 de diciembre de 2025</p>
                            </div>

                            {/* Section 1 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">1. Aceptación de Términos</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Al acceder y utilizar el sitio web de VÆL ULFHER, aceptas estar vinculado por estos términos y condiciones.
                                    Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestro sitio web.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor
                                    inmediatamente después de su publicación en el sitio. Tu uso continuado del sitio constituye tu aceptación
                                    de los términos modificados.
                                </p>
                            </Card>

                            {/* Section 2 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">2. Descripción del Servicio</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    VÆL ULFHER ofrece:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Venta de productos artesanales nórdicos (joyería, armas, hidromiel, artículos de cuero)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Clases de combate histórico (HEMA, combate vikingo, esgrima)</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Talleres educativos en oficios tradicionales</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Organización de eventos culturales y ceremonias</span>
                                    </li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed">
                                    Nos esforzamos por proporcionar productos y servicios de la más alta calidad, honrando la tradición
                                    mientras abrazamos la innovación moderna.
                                </p>
                            </Card>

                            {/* Section 3 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">3. Restricciones de Edad</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Ciertos productos y servicios tienen restricciones de edad:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span><strong>Hidromiel y bebidas alcohólicas:</strong> Debe ser mayor de 21 años</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span><strong>Armas y cuchillos:</strong> Restricciones según la legislación local</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span><strong>Clases de combate:</strong> Mayores de 16 años (con consentimiento parental si es menor)</span>
                                    </li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed">
                                    Nos reservamos el derecho de solicitar verificación de edad antes de procesar cualquier compra o inscripción
                                    a servicios restringidos.
                                </p>
                            </Card>

                            {/* Section 4 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">4. Responsabilidad del Usuario</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Eres responsable de:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Mantener la confidencialidad de tu cuenta y contraseña</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Usar nuestros servicios de manera legal y ética</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>No transmitir virus, malware o código malicioso</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Respetar la propiedad intelectual de VÆL ULFHER</span>
                                    </li>
                                </ul>
                            </Card>

                            {/* Section 5 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">5. Productos y Precios</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Todos nuestros productos son descritos de la manera más precisa posible. Sin embargo:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>No garantizamos la precisión exacta de colores, tamaños o descripciones</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Nos reservamos el derecho de cambiar precios sin previo aviso</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>No somos responsables de errores tipográficos en los precios</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Los productos artesanales pueden variar ligeramente debido a su naturaleza única</span>
                                    </li>
                                </ul>
                            </Card>

                            {/* Section 6 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">6. Reembolsos y Devoluciones</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Aceptamos devoluciones dentro de 30 días de la compra en las siguientes condiciones:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>El producto debe estar sin usar y en condiciones originales</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Los costos de envío de devolución corren por cuenta del cliente</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Los productos personalizados o hechos por encargo no son reembolsables</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Los eventos y servicios no son reembolsables una vez completados</span>
                                    </li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed">
                                    Para iniciar un reembolso, contacta a nuestro equipo de servicio al cliente.
                                </p>
                            </Card>

                            {/* Section 7 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">7. Exención de Responsabilidad</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Las clases de combate, talleres y entrenamientos conllevan riesgos de lesión. Al participar, aceptas:
                                </p>
                                <ul className="space-y-2 text-muted-foreground mb-4">
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Participar bajo tu propio riesgo</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Liberar a VÆL ULFHER de toda responsabilidad por lesiones</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Tener seguro médico o asumir los costos de tratamiento</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="text-primary">•</span>
                                        <span>Seguir todas las instrucciones de seguridad proporcionadas</span>
                                    </li>
                                </ul>
                            </Card>

                            {/* Section 8 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">8. Limitación de Responsabilidad</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    En la máxima medida permitida por la ley, VÆL ULFHER no será responsable por daños indirectos, incidentales,
                                    especiales, consecuentes o punitivos derivados del uso de nuestros productos o servicios, incluso si se nos
                                    ha informado de la posibilidad de tales daños.
                                </p>
                            </Card>

                            {/* Section 9 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">9. Propiedad Intelectual</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Todo el contenido del sitio web, incluyendo texto, gráficos, logos, imágenes y software, es propiedad de
                                    VÆL ULFHER o sus proveedores de contenido y está protegido por leyes internacionales de derechos de autor.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    No puedes reproducir, distribuir, transmitir o usar cualquier contenido sin nuestro consentimiento previo
                                    por escrito.
                                </p>
                            </Card>

                            {/* Section 10 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">10. Ley Aplicable</h2>
                                <p className="text-muted-foreground leading-relaxed">
                                    Estos términos y condiciones se rigen por las leyes del país donde opera VÆL ULFHER, sin considerar sus
                                    disposiciones sobre conflicto de leyes. Cualquier litigio derivado de estos términos se someterá a la
                                    jurisdicción exclusiva de los tribunales competentes.
                                </p>
                            </Card>

                            {/* Section 11 */}
                            <Card className="p-8 bg-card/50 border-primary/20">
                                <h2 className="text-2xl font-serif font-bold mb-4 text-primary">11. Contacto</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    Si tienes preguntas sobre estos términos y condiciones, por favor contacta con nosotros:
                                </p>
                                <div className="space-y-2 text-muted-foreground">
                                    <p><strong>VÆL ULFHER</strong></p>
                                    <p>Email: <Link href="mailto:info@vaelulfher.com" className="text-primary hover:text-primary/80">info@vaelulfher.com</Link></p>
                                    <p>Página de Contacto: <Link href="/contact" className="text-primary hover:text-primary/80">Ver formulario de contacto</Link></p>
                                </div>
                            </Card>
                        </div>

                        <div className="mt-12 pt-8 border-t border-border/40">
                            <p className="text-sm text-muted-foreground text-center">
                                &copy; 2025 VÆL ULFHER. Todos los derechos reservados. Estos términos se aplican a todos los usuarios del sitio web.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            <SiteFooter />
        </div>
    )
}