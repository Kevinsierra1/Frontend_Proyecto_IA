import * as React from 'react'
import { Link } from 'react-router'
import { ShoppingBag } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { FulfillmentBadge, OrderStatusBadge } from '@/modules/storefront/components'
import { useMyOrders } from '@/modules/storefront/hooks'
import { formatCurrencyCOP } from '@/utils/currency'

const PAGE_SIZE = 10

export function OrderHistoryPage() {
  const [page, setPage] = React.useState(1)
  const { data, isLoading } = useMyOrders(page, PAGE_SIZE)

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">Mis pedidos</h1>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full" />
          ))}
        </div>
      ) : data && data.data.length > 0 ? (
        <div className="space-y-3">
          {data.data.map((order) => (
            <Card key={order.id} className="flex-row items-center justify-between gap-4 p-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{order.number}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(order.date).toLocaleDateString('es-CO', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <FulfillmentBadge fulfillmentType={order.fulfillmentType} />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground">
                  {formatCurrencyCOP(order.total)}
                </span>
                <OrderStatusBadge status={order.status} />
              </div>
            </Card>
          ))}

          {data.meta.totalPages > 1 && (
            <div className="flex justify-center gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </Button>
              <span className="flex items-center px-2 text-sm text-muted-foreground">
                {page} / {data.meta.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Siguiente
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="py-16 text-center">
          <ShoppingBag className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
          <p className="mt-4 text-sm text-muted-foreground">Aún no tienes pedidos.</p>
          <Button asChild className="mt-6">
            <Link to="/tienda">Ir al catálogo</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
