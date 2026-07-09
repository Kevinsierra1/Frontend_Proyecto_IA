import { Badge } from '@/components/ui/badge'
import { STOCK_STATUS_LABEL } from '@/modules/inventory/constants/inventory.constants'
import { EStockStatus } from '@/modules/inventory/types/inventory.types'
import { cn } from '@/lib/utils'

export interface StockIndicatorProps {
  status: EStockStatus
  currentStock: number
  minStock?: number
  className?: string
}

const STATUS_VARIANT: Record<EStockStatus, 'success' | 'warning' | 'danger' | 'neutral'> = {
  [EStockStatus.NORMAL]: 'success',
  [EStockStatus.LOW]: 'warning',
  [EStockStatus.CRITICAL]: 'danger',
  [EStockStatus.OUT]: 'neutral',
}

/** Compact stock-level indicator reused across Existencias, product detail and Kardex. */
export function StockIndicator({ status, currentStock, minStock, className }: StockIndicatorProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="font-medium text-foreground">{currentStock}</span>
      <Badge variant={STATUS_VARIANT[status]}>{STOCK_STATUS_LABEL[status]}</Badge>
      {typeof minStock === 'number' && (
        <span className="text-xs text-muted-foreground">mín. {minStock}</span>
      )}
    </div>
  )
}
