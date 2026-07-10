import { Link, Navigate, useLocation } from 'react-router'
import { CheckCircle2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatCurrencyCOP } from '@/utils/currency'
import type { IPlaceOrderResponse } from '@/modules/storefront/types/storefront.types'

export function OrderConfirmationPage() {
  const location = useLocation()
  const order = (location.state as { order?: IPlaceOrderResponse } | null)?.order

  if (!order) {
    return <Navigate to="/tienda/pedidos" replace />
  }

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-16 text-center sm:px-6">
      <CheckCircle2 className="mx-auto size-14 text-success" aria-hidden="true" />
      <h1 className="text-2xl font-semibold text-foreground">¡Pedido registrado!</h1>
      <p className="text-sm text-muted-foreground">
        Hemos reservado tu pedido. Puedes recogerlo y pagarlo en tienda.
      </p>

      <Card className="items-center gap-2 p-6">
        <span className="text-xs text-muted-foreground">Número de pedido</span>
        <span className="text-lg font-semibold text-foreground">{order.saleNumber}</span>
        <span className="mt-2 text-xs text-muted-foreground">Total</span>
        <span className="text-base font-medium text-foreground">{formatCurrencyCOP(order.total)}</span>
      </Card>

      <div className="flex justify-center gap-3">
        <Button asChild variant="outline">
          <Link to="/tienda">Seguir comprando</Link>
        </Button>
        <Button asChild>
          <Link to="/tienda/pedidos">Ver mis pedidos</Link>
        </Button>
      </div>
    </div>
  )
}
