import { Badge } from '@/components/ui/badge'

const ORDER_STATUS_LABEL: Record<string, string> = {
  suspended: 'En preparación',
  completed: 'Completado',
  voided: 'Anulado',
  refunded: 'Devuelto',
}

const ORDER_STATUS_VARIANT: Record<string, 'success' | 'warning' | 'danger' | 'neutral'> = {
  suspended: 'warning',
  completed: 'success',
  voided: 'danger',
  refunded: 'neutral',
}

interface OrderStatusBadgeProps {
  status: string
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <Badge variant={ORDER_STATUS_VARIANT[status] ?? 'neutral'}>
      {ORDER_STATUS_LABEL[status] ?? status}
    </Badge>
  )
}
