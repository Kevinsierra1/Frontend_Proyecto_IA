import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import type { ProgressCardProps } from './ProgressCard.types'

const INDICATOR_CLASSES: Record<NonNullable<ProgressCardProps['variant']>, string> = {
  default: '',
  success: '[&>[data-slot=progress-indicator]]:bg-success',
  warning: '[&>[data-slot=progress-indicator]]:bg-warning',
  danger: '[&>[data-slot=progress-indicator]]:bg-destructive',
}

/** Card with a labeled progress bar for imports, uploads and other long-running processes. */
export function ProgressCard({
  title,
  description,
  value,
  valueLabel,
  variant = 'default',
  className,
}: ProgressCardProps) {
  const clamped = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('space-y-3 rounded-card border bg-card p-5 shadow-card', className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <span className="text-sm font-semibold text-foreground">{valueLabel ?? `${Math.round(clamped)}%`}</span>
      </div>
      <Progress value={clamped} className={INDICATOR_CLASSES[variant]} />
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
    </div>
  )
}
