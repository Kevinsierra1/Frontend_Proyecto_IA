import type * as React from 'react'

export interface ChartCardProps {
  title: string
  description?: string
  /** Toolbar rendered top-right, e.g. a period selector. */
  actions?: React.ReactNode
  /** Rendered below the chart, e.g. a legend or summary line. */
  footer?: React.ReactNode
  loading?: boolean
  /** Chart area height. Defaults to `320px`. */
  height?: number | string
  children: React.ReactNode
  className?: string
}
