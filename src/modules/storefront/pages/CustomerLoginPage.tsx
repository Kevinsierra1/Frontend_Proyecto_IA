import { CustomerLoginForm } from '@/modules/storefront/components'

export function CustomerLoginPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-sm flex-col justify-center space-y-8 px-4 py-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Inicia sesión</h1>
        <p className="text-sm text-muted-foreground">Ingresa a tu cuenta para completar tu compra.</p>
      </div>
      <CustomerLoginForm />
    </div>
  )
}
