export interface ProgressCardProps {
  title: string
  description?: string
  /** Progress percentage from 0 to 100. */
  value: number
  /** Overrides the auto-generated "N%" label. */
  valueLabel?: string
  variant?: 'default' | 'success' | 'warning' | 'danger'
  className?: string
}
