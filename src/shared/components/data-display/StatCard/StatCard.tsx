import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { StatCardProps } from './StatCard.types'

/**
 * Simplified, trend-less stat display — the "Mini KPI" / "Large KPI" /
 * "Metric Card" entries from CDS-001's Estadísticas section. Reach for
 * `KpiCard` instead when a percentage trend is needed.
 */
export function StatCard({ label, value, icon: Icon, size = 'sm', loading, className }: StatCardProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-card border bg-card shadow-card',
        size === 'sm' ? 'p-3' : 'p-5',
        className,
      )}
    >
      {Icon && (
        <div
          className={cn(
            'flex shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground',
            size === 'sm' ? 'size-9' : 'size-12',
          )}
        >
          <Icon className={size === 'sm' ? 'size-4' : 'size-5'} />
        </div>
      )}
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">{label}</p>
        {loading ? (
          <Skeleton className={cn('mt-1', size === 'sm' ? 'h-5 w-16' : 'h-7 w-24')} />
        ) : (
          <p className={cn('font-semibold text-foreground', size === 'sm' ? 'text-lg' : 'text-2xl')}>
            {value}
          </p>
        )}
      </div>
    </div>
  )
}
