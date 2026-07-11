import { Link } from 'react-router'
import { ChevronRight, Package } from 'lucide-react'

import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { OrderStatusBadge } from '@/modules/storefront/components/OrderStatusBadge'
import { useMyOrders } from '@/modules/storefront/hooks'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import { formatCurrencyCOP } from '@/utils/currency'

/** Surfaces order status right on the catalog home page — the small header icon alone wasn't
 * discoverable enough for a customer wondering "what happened to my order?" right after buying. */
export function RecentOrdersWidget() {
  const isAuthenticated = useCustomerAuthStore((state) => state.isAuthenticated)
  const { data, isLoading } = useMyOrders(1, 3, isAuthenticated)

  if (!isAuthenticated) {
    return null
  }

  if (isLoading) {
    return <Skeleton className="mx-auto h-20 w-full max-w-2xl" />
  }

  if (!data || data.data.length === 0) {
    return null
  }

  return (
    <Card className="mx-auto w-full max-w-2xl gap-3 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Package className="size-4" aria-hidden="true" />
          Tus pedidos recientes
        </div>
        <Link
          to="/tienda/pedidos"
          className="flex items-center gap-0.5 text-sm text-muted-foreground hover:text-foreground"
        >
          Ver todos
          <ChevronRight className="size-4" />
        </Link>
      </div>

      <div className="space-y-2">
        {data.data.map((order) => (
          <div key={order.id} className="flex items-center justify-between text-sm">
            <span className="text-foreground">{order.number}</span>
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">{formatCurrencyCOP(order.total)}</span>
              <OrderStatusBadge status={order.status} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
