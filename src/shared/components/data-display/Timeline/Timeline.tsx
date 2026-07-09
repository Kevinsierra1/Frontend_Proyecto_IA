import { format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import { Circle } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { TimelineProps, TTimelineVariant } from './Timeline.types'

const VARIANT_CLASSES: Record<TTimelineVariant, string> = {
  default: 'bg-muted-foreground/60',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
  info: 'bg-info',
}

/**
 * Vertical event timeline for auditoría, historial, Kardex y actividad
 * reciente (CDS-001: Timeline). Purely presentational — the caller
 * supplies already-fetched, already-typed events.
 */
export function Timeline({ items, showRelativeTime = true, className }: TimelineProps) {
  return (
    <ol className={cn('relative space-y-6 border-l border-border pl-6', className)}>
      {items.map((item) => {
        const Icon = item.icon
        const variant = item.variant ?? 'default'

        return (
          <li key={item.id} className="relative">
            <span
              className={cn(
                'absolute top-1 -left-[1.6rem] flex size-4 items-center justify-center rounded-full ring-4 ring-background',
                VARIANT_CLASSES[variant],
              )}
            >
              {Icon ? (
                <Icon className="size-2.5 text-background" />
              ) : (
                <Circle className="size-2 fill-background text-background" />
              )}
            </span>

            <div className="flex flex-col gap-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <p className="text-sm font-medium text-foreground">{item.title}</p>
                <time
                  dateTime={item.timestamp.toISOString()}
                  className="shrink-0 text-xs text-muted-foreground"
                >
                  {showRelativeTime
                    ? formatDistanceToNow(item.timestamp, { addSuffix: true, locale: es })
                    : format(item.timestamp, "d MMM yyyy, HH:mm'h'", { locale: es })}
                </time>
              </div>
              {item.description && (
                <p className="text-sm text-muted-foreground">{item.description}</p>
              )}
              {item.content}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
