import {
  Ban,
  DollarSign,
  PackagePlus,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react'

import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Timeline, type TimelineItem, type TTimelineVariant } from '@/shared/components/data-display/Timeline'
import type { IProductHistoryEvent, TProductHistoryEventType } from '@/modules/products/types/product.types'

const EVENT_ICON: Record<TProductHistoryEventType, TimelineItem['icon']> = {
  created: Sparkles,
  'price-changed': DollarSign,
  'purchase-registered': PackagePlus,
  'sale-registered': ShoppingCart,
  'stock-adjusted': SlidersHorizontal,
  'status-changed': Ban,
}

const EVENT_VARIANT: Record<TProductHistoryEventType, TTimelineVariant> = {
  created: 'success',
  'price-changed': 'warning',
  'purchase-registered': 'info',
  'sale-registered': 'success',
  'stock-adjusted': 'default',
  'status-changed': 'danger',
}

export interface ProductHistoryProps {
  events: IProductHistoryEvent[]
}

/** Product audit trail — creación, cambios de precio, compras, ventas y ajustes de stock (FDS-003 §9). */
export function ProductHistory({ events }: ProductHistoryProps) {
  if (events.length === 0) {
    return <EmptyState title="Sin actividad registrada" description="Este producto aún no tiene historial." />
  }

  const items: TimelineItem[] = events.map((event) => ({
    id: event.id,
    title: event.description,
    description: `Por ${event.userName}`,
    timestamp: new Date(event.createdAt),
    icon: EVENT_ICON[event.type],
    variant: EVENT_VARIANT[event.type],
  }))

  return <Timeline items={items} />
}
