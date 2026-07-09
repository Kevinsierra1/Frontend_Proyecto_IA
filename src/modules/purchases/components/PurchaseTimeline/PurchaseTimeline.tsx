import { FileClock } from 'lucide-react'

import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Timeline, type TimelineItem } from '@/shared/components/data-display/Timeline'
import type { IPurchaseOrderHistoryEvent } from '@/modules/purchases/types/purchase.types'

export interface PurchaseTimelineProps {
  events: IPurchaseOrderHistoryEvent[]
}

/** Order lifecycle trail: creada → aprobada → recepciones → cerrada (CDS-001: PurchaseTimeline). */
export function PurchaseTimeline({ events }: PurchaseTimelineProps) {
  if (events.length === 0) {
    return <EmptyState icon={<FileClock className="size-6" />} title="Sin actividad registrada" />
  }

  const items: TimelineItem[] = events.map((event) => ({
    id: event.id,
    title: event.description,
    description: `Por ${event.userName}`,
    timestamp: new Date(event.createdAt),
  }))

  return <Timeline items={items} />
}
