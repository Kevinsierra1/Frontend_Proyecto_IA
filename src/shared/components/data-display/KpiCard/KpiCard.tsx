import type * as React from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'

import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export interface KpiCardProps {
  title: string
  value?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label?: string
  }
  loading?: boolean
  className?: string
}

export function KpiCard({ title, value, icon, trend, loading, className }: KpiCardProps) {
  const isPositive = trend ? trend.value >= 0 : undefined

  return (
    <Card className={cn('gap-3 py-5', className)}>
      <CardHeader className="flex flex-row items-center justify-between px-5">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </CardHeader>
      <CardContent className="px-5">
        {loading ? (
          <Skeleton className="h-8 w-24" />
        ) : (
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-semibold tracking-tight text-foreground">{value}</p>
            {trend && (
              <span
                className={cn(
                  'flex items-center gap-0.5 text-xs font-medium',
                  isPositive ? 'text-success' : 'text-destructive',
                )}
              >
                {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                {Math.abs(trend.value)}%
              </span>
            )}
          </div>
        )}
        {trend?.label && <p className="mt-1 text-xs text-muted-foreground">{trend.label}</p>}
      </CardContent>
    </Card>
  )
}
