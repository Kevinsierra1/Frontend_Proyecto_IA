import { ArrowDownCircle, ArrowUpCircle, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { MOVEMENT_TYPE_LABEL } from '@/modules/inventory/constants/inventory.constants'
import type { IMovement } from '@/modules/inventory/types/inventory.types'
import { cn } from '@/lib/utils'

export interface MovementCardProps {
  movement: IMovement
  /** Called when the user clicks the document reference, if the movement has one. */
  onOpenDocument?: (documentUrl: string) => void
  className?: string
}

/** Single-movement summary card, used for dashboards and mobile lists (CDS-001: MovementCard). */
export function MovementCard({ movement, onOpenDocument, className }: MovementCardProps) {
  const isEntry = movement.entryQty > 0

  return (
    <div className={cn('flex items-center gap-3 rounded-card border bg-card p-4', className)}>
      <div
        className={cn(
          'flex size-9 shrink-0 items-center justify-center rounded-full',
          isEntry ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning',
        )}
      >
        {isEntry ? <ArrowUpCircle className="size-4" /> : <ArrowDownCircle className="size-4" />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{movement.productName}</p>
          <Badge variant="neutral">{MOVEMENT_TYPE_LABEL[movement.type]}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {format(new Date(movement.date), "d MMM yyyy, HH:mm'h'", { locale: es })} · {movement.userName}
        </p>
        {movement.documentLabel && (
          <button
            type="button"
            disabled={!movement.documentUrl || !onOpenDocument}
            onClick={() => movement.documentUrl && onOpenDocument?.(movement.documentUrl)}
            className="mt-0.5 flex items-center gap-1 text-xs text-primary underline-offset-2 hover:underline disabled:cursor-default disabled:text-muted-foreground disabled:no-underline"
          >
            {movement.documentLabel}
            {movement.documentUrl && <ExternalLink className="size-3" />}
          </button>
        )}
      </div>

      <div className="shrink-0 text-right">
        <p className={cn('text-sm font-semibold', isEntry ? 'text-success' : 'text-warning')}>
          {isEntry ? '+' : '-'}
          {isEntry ? movement.entryQty : movement.exitQty}
        </p>
        <p className="text-xs text-muted-foreground">Saldo: {movement.balance}</p>
      </div>
    </div>
  )
}
