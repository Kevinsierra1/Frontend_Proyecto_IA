import { CustomerRegisterForm } from '@/modules/storefront/components'

export function CustomerRegisterPage() {
  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center space-y-8 px-4 py-8">
      <div className="space-y-1.5 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Crea tu cuenta</h1>
        <p className="text-sm text-muted-foreground">
          Regístrate para completar tu compra y ver tu historial de pedidos.
        </p>
      </div>
      <CustomerRegisterForm />
    </div>
  )
}
