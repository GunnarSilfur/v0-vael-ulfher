"use client"

import type React from "react"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mail, MapPin, Phone, Clock } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Handle form submission
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-32 overflow-hidden border-b border-border/40">
          <div className="absolute inset-0 z-0">
            <img
              src="/viking-runestone-in-forest-landscape.jpg"
              alt="Contáctanos"
              className="w-full h-full object-cover opacity-30"
            />
          </div>

          <div className="relative z-10 flex items-center justify-center min-h-[400px]">
            <div className="container px-4 text-center mx-auto">
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Ponte en Contacto</h1>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto">
                ¿Preguntas sobre nuestros productos o clases? Nos encantaría escucharte
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container w-full max-w-screen-2xl mx-auto px-8">
            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-serif font-bold mb-6">Envíanos un Mensaje</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nombre
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="tu@correo.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Asunto
                    </label>
                    <select
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Selecciona un asunto</option>
                      <option value="products">Consulta de Productos</option>
                      <option value="classes">Clases de Combate</option>
                      <option value="workshops">Talleres</option>
                      <option value="custom">Pedido Personalizado</option>
                      <option value="other">Otro</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Mensaje
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-input border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      placeholder="Cuéntanos más sobre tu consulta..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Enviar Mensaje
                  </Button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-serif font-bold mb-6">Información de Contacto</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">
                    Ya sea que estés interesado en nuestros productos, quieras unirte a una clase o tengas preguntas sobre pedidos
                    personalizados, estamos aquí para ayudarte.
                  </p>
                </div>

                <Card className="p-6">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Visítanos</h3>
                        <p className="text-sm text-muted-foreground">Sala de Herencia Vikinga</p>
                        <p className="text-sm text-muted-foreground">1234 Norse Way</p>
                        <p className="text-sm text-muted-foreground">Uppsala, Suecia</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Envíanos un Correo</h3>
                        <p className="text-sm text-muted-foreground">info@nordr.com</p>
                        <p className="text-sm text-muted-foreground">shop@nordr.com</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Llámanos</h3>
                        <p className="text-sm text-muted-foreground">+46 18 123 4567</p>
                        <p className="text-sm text-muted-foreground">Lun-Vie: 9am-6pm CET</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Horario de Taller</h3>
                        <p className="text-sm text-muted-foreground">Martes-Viernes: 10am-7pm</p>
                        <p className="text-sm text-muted-foreground">Sábado: 9am-5pm</p>
                        <p className="text-sm text-muted-foreground">Domingo-Lunes: Cerrado</p>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 bg-primary/5 border-primary/20">
                  <h3 className="font-semibold mb-2">Pedidos Personalizados</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    ¿Interesado en una pieza personalizada? Nuestros maestros artesanos pueden crear joyería, armas o artículos de cuero
                    hechos a medida según tus especificaciones. Contáctanos para discutir tu visión.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
