import { Badge } from '@/components/ui/badge'
import { PURCHASE_ORDER_STATUS_LABEL, PURCHASE_ORDER_STATUS_VARIANT } from '@/modules/purchases/constants/purchase.constants'
import type { EPurchaseOrderStatus } from '@/modules/purchases/types/purchase.types'

export interface OrderStatusProps {
  status: EPurchaseOrderStatus
}

/** Purchase order status badge (CDS-001: OrderStatus). */
export function OrderStatus({ status }: OrderStatusProps) {
  return <Badge variant={PURCHASE_ORDER_STATUS_VARIANT[status]}>{PURCHASE_ORDER_STATUS_LABEL[status]}</Badge>
}
