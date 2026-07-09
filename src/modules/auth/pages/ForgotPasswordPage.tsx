import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import { ForgotPasswordForm } from '@/modules/auth/components/ForgotPasswordForm'

export function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-sm space-y-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Recuperar contraseña
        </h1>
        <p className="text-sm text-muted-foreground">
          Ingresa tu correo y te enviaremos un enlace para restablecerla.
        </p>
      </div>
      <ForgotPasswordForm />
      <Link
        to="/login"
        className="flex items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Volver al inicio de sesión
      </Link>
    </div>
  )
}
