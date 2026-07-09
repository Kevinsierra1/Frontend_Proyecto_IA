import type * as React from 'react'

export type TTimelineVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

export interface TimelineItem {
  id: string
  title: string
  description?: string
  timestamp: Date
  icon?: React.ComponentType<{ className?: string }>
  variant?: TTimelineVariant
  /** Extra content rendered below the description, e.g. a diff or metadata list. */
  content?: React.ReactNode
}

export interface TimelineProps {
  items: TimelineItem[]
  /** Shows a relative time ("hace 2 horas") next to the absolute date. Defaults to `true`. */
  showRelativeTime?: boolean
  className?: string
}
