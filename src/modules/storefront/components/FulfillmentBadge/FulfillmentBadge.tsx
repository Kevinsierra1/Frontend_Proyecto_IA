import { Store, Truck } from 'lucide-react'

import { Badge } from '@/components/ui/badge'

interface FulfillmentBadgeProps {
  fulfillmentType: string
}

export function FulfillmentBadge({ fulfillmentType }: FulfillmentBadgeProps) {
  const isDelivery = fulfillmentType === 'Delivery'

  return (
    <Badge variant={isDelivery ? 'info' : 'neutral'} className="gap-1.5">
      {isDelivery ? <Truck className="size-3" /> : <Store className="size-3" />}
      {isDelivery ? 'Domicilio' : 'Recoger en tienda'}
    </Badge>
  )
}
