import type * as React from 'react'

export type TStatCardSize = 'sm' | 'lg'

export interface StatCardProps {
  label: string
  value: string
  icon?: React.ComponentType<{ className?: string }>
  /** `sm` renders a compact "Mini KPI"; `lg` renders a "Large KPI". Defaults to `sm`. */
  size?: TStatCardSize
  loading?: boolean
  className?: string
}
