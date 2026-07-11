import { Link, Navigate, useLocation } from 'react-router'
import { CheckCircle2, Store, Truck } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrencyCOP } from '@/utils/currency'
import type { IPlaceOrderResponse } from '@/modules/storefront/types/storefront.types'

export function OrderConfirmationPage() {
  const location = useLocation()
  const order = (location.state as { order?: IPlaceOrderResponse } | null)?.order

  if (!order) {
    return <Navigate to="/tienda/pedidos" replace />
  }

  const isDelivery = order.fulfillmentType === 'Delivery'

  return (
    <div className="mx-auto max-w-lg space-y-6 px-4 py-16 text-center sm:px-6">
      <CheckCircle2 className="mx-auto size-14 text-success" aria-hidden="true" />
      <h1 className="text-2xl font-semibold text-foreground">¡Pedido registrado!</h1>
      <p className="text-sm text-muted-foreground">
        Hemos reservado tu pedido.{' '}
        {isDelivery ? 'Lo llevaremos a la dirección indicada.' : 'Puedes recogerlo en tienda.'} El pago
        se realiza al momento de {isDelivery ? 'la entrega' : 'recogerlo'}.
      </p>

      <Card className="items-center gap-2 p-6">
        <span className="text-xs text-muted-foreground">Número de pedido</span>
        <span className="text-lg font-semibold text-foreground">{order.saleNumber}</span>
        <span className="mt-2 text-xs text-muted-foreground">Total</span>
        <span className="text-base font-medium text-foreground">{formatCurrencyCOP(order.total)}</span>

        <Separator className="my-2 w-full" />

        <Badge variant={isDelivery ? 'info' : 'neutral'} className="gap-1.5">
          {isDelivery ? <Truck className="size-3" /> : <Store className="size-3" />}
          {isDelivery ? 'Domicilio' : 'Recoger en tienda'}
        </Badge>
        {isDelivery && order.deliveryAddress && (
          <span className="text-sm text-muted-foreground">{order.deliveryAddress}</span>
        )}
        {order.preferredPaymentMethod && (
          <span className="text-xs text-muted-foreground">
            Pago preferido: {order.preferredPaymentMethod}
          </span>
        )}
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
