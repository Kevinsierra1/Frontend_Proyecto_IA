import { ResetPasswordForm } from '@/modules/auth/components/ResetPasswordForm'

export function ResetPasswordPage() {
  return (
    <div className="w-full max-w-sm space-y-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Restablecer contraseña
        </h1>
        <p className="text-sm text-muted-foreground">Crea una nueva contraseña para tu cuenta.</p>
      </div>
      <ResetPasswordForm />
    </div>
  )
}
