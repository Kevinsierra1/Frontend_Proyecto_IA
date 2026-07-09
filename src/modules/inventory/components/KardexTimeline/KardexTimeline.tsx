import { ArrowDownCircle, ArrowUpCircle } from 'lucide-react'

import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Timeline, type TimelineItem } from '@/shared/components/data-display/Timeline'
import { MOVEMENT_TYPE_LABEL } from '@/modules/inventory/constants/inventory.constants'
import type { IMovement } from '@/modules/inventory/types/inventory.types'

export interface KardexTimelineProps {
  movements: IMovement[]
}

/** Compact chronological view of a product's Kardex, as an alternative to the full table (CDS-001: KardexTimeline). */
export function KardexTimeline({ movements }: KardexTimelineProps) {
  if (movements.length === 0) {
    return <EmptyState title="Sin movimientos registrados" />
  }

  const items: TimelineItem[] = movements.map((movement) => {
    const isEntry = movement.entryQty > 0
    return {
      id: movement.id,
      title: `${MOVEMENT_TYPE_LABEL[movement.type]} · ${isEntry ? '+' : '-'}${isEntry ? movement.entryQty : movement.exitQty}`,
      description: `${movement.documentLabel ?? 'Sin documento'} · Saldo: ${movement.balance}`,
      timestamp: new Date(movement.date),
      icon: isEntry ? ArrowUpCircle : ArrowDownCircle,
      variant: isEntry ? 'success' : 'warning',
    }
  })

  return <Timeline items={items} />
}
