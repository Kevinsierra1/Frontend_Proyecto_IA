import { PackageCheck } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import type { IReceptionListItem } from '@/modules/purchases/types/purchase.types'
import { cn } from '@/lib/utils'

export interface ReceptionCardProps {
  reception: IReceptionListItem
  className?: string
}

/** Single-reception summary card (CDS-001: ReceptionCard). */
export function ReceptionCard({ reception, className }: ReceptionCardProps) {
  const isComplete = reception.pendingQty === 0

  return (
    <div className={cn('flex items-center gap-3 rounded-card border bg-card p-4', className)}>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
        <PackageCheck className="size-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{reception.productName}</p>
          <span className="shrink-0 text-xs text-muted-foreground">{reception.orderNumber}</span>
        </div>
        <p className="text-xs text-muted-foreground">
          {format(new Date(reception.date), "d MMM yyyy, HH:mm'h'", { locale: es })} · {reception.userName}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold text-success">+{reception.receivedQty}</p>
        {isComplete ? (
          <Badge variant="success">Completa</Badge>
        ) : (
          <Badge variant="warning">{reception.pendingQty} pendiente</Badge>
        )}
      </div>
    </div>
  )
}
