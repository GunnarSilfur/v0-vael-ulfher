import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Revisa tu correo</CardTitle>
          <CardDescription>Confirma tu cuenta para continuar</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Te has registrado correctamente. Te enviamos un correo de confirmación; ábrelo y confirma tu cuenta antes de
            iniciar sesión.
          </p>
          <Button asChild variant="outline" className="bg-transparent">
            <Link href="/auth/login">Volver a iniciar sesión</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
