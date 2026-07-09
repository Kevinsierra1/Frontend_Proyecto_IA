import { Badge } from '@/components/ui/badge'
import { LOT_STATUS_LABEL } from '@/modules/inventory/constants/inventory.constants'
import { ELotStatus } from '@/modules/inventory/types/inventory.types'

export interface LotBadgeProps {
  code: string
  status: ELotStatus
  daysRemaining?: number | null
}

const STATUS_VARIANT: Record<ELotStatus, 'success' | 'warning' | 'danger'> = {
  [ELotStatus.ACTIVE]: 'success',
  [ELotStatus.EXPIRING]: 'warning',
  [ELotStatus.EXPIRED]: 'danger',
}

/** Lot code + expiration status, color-coded (CDS-001: LotBadge). */
export function LotBadge({ code, status, daysRemaining }: LotBadgeProps) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-sm text-foreground">{code}</span>
      <Badge variant={STATUS_VARIANT[status]}>
        {LOT_STATUS_LABEL[status]}
        {status === ELotStatus.EXPIRING && typeof daysRemaining === 'number' && ` · ${daysRemaining}d`}
      </Badge>
    </div>
  )
}
