import { LoginForm } from '@/modules/auth/components/LoginForm'

export function LoginPage() {
  return (
    <div className="w-full max-w-sm space-y-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Bienvenido nuevamente
        </h1>
        <p className="text-sm text-muted-foreground">
          Ingresa tus credenciales para acceder a SmartLiquor ERP.
        </p>
      </div>
      <LoginForm />
    </div>
  )
}
