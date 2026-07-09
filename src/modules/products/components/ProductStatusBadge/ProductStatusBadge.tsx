import { Badge } from '@/components/ui/badge'
import { PRODUCT_STATUS_LABEL } from '@/modules/products/constants/product.constants'
import { EProductStatus } from '@/modules/products/types/product.types'

export interface ProductStatusBadgeProps {
  status: EProductStatus
}

export function ProductStatusBadge({ status }: ProductStatusBadgeProps) {
  return (
    <Badge variant={status === EProductStatus.ACTIVE ? 'success' : 'neutral'}>
      {PRODUCT_STATUS_LABEL[status]}
    </Badge>
  )
}
