import { Navigate } from 'react-router'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { usePlaceOrder } from '@/modules/storefront/hooks'
import { cartSubtotal, cartTaxes, cartTotal, useCartStore } from '@/shared/store/cart.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import { formatCurrencyCOP } from '@/utils/currency'
import { ApiError } from '@/utils/api-error'

export function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const customer = useCustomerAuthStore((state) => state.customer)
  const placeOrder = usePlaceOrder()

  if (items.length === 0) {
    return <Navigate to="/tienda/carrito" replace />
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">Confirmar pedido</h1>

      {customer && (
        <p className="text-sm text-muted-foreground">
          Comprando como <span className="font-medium text-foreground">{customer.email}</span>
        </p>
      )}

      {placeOrder.isError && (
        <Alert variant="error">
          <AlertDescription>
            {placeOrder.error instanceof ApiError
              ? placeOrder.error.message
              : 'No fue posible registrar el pedido.'}
          </AlertDescription>
        </Alert>
      )}

      <Card className="gap-3 p-6">
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <span className="text-foreground">
                {item.quantity} × {item.name}
              </span>
              <span className="text-muted-foreground">
                {formatCurrencyCOP(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatCurrencyCOP(cartSubtotal(items))}</span>
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>IVA</span>
          <span>{formatCurrencyCOP(cartTaxes(items))}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatCurrencyCOP(cartTotal(items))}</span>
        </div>
      </Card>

      <Alert variant="info">
        <AlertDescription>
          Tu pedido reserva el stock de inmediato. El pago se realiza en tienda al recoger o entregar
          tu compra.
        </AlertDescription>
      </Alert>

      <Button
        fullWidth
        size="lg"
        loading={placeOrder.isPending}
        onClick={() =>
          placeOrder.mutate({
            lines: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
          })
        }
      >
        {placeOrder.isPending ? 'Registrando pedido...' : 'Confirmar pedido'}
      </Button>
    </div>
  )
}
