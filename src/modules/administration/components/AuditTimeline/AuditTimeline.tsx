import { History } from 'lucide-react'

import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Timeline, type TimelineItem } from '@/shared/components/data-display/Timeline'
import type { IAuditLogEntry } from '@/modules/administration/types/audit.types'
import { EAuditResult } from '@/modules/administration/types/audit.types'

export interface AuditTimelineProps {
  events: IAuditLogEntry[]
}

/** System-wide audit feed, used as the mobile fallback for the audit log table (CDS-001: AuditTimeline). */
export function AuditTimeline({ events }: AuditTimelineProps) {
  if (events.length === 0) {
    return <EmptyState icon={<History className="size-6" />} title="Sin actividad registrada" />
  }

  const items: TimelineItem[] = events.map((event) => ({
    id: event.id,
    title: event.action,
    description: `${event.userName} · ${event.module}`,
    timestamp: new Date(event.createdAt),
    variant: event.result === EAuditResult.SUCCESS ? 'success' : 'danger',
    content: event.detail ? <p className="text-xs text-muted-foreground">{event.detail}</p> : undefined,
  }))

  return <Timeline items={items} />
}
