import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { ChartCardProps } from './ChartCard.types'

/**
 * Wrapper every chart in the ERP renders through, keeping title, actions
 * and loading/empty handling consistent (CDS-001: ChartCard). Pass a
 * Recharts `ResponsiveContainer` (or any chart) as `children` — this
 * component only owns the chrome around it.
 */
export function ChartCard({
  title,
  description,
  actions,
  footer,
  loading = false,
  height = 320,
  children,
  className,
}: ChartCardProps) {
  return (
    <Card className={cn('gap-4', className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {actions}
      </CardHeader>
      <CardContent style={{ height }}>
        {loading ? <Skeleton className="h-full w-full" /> : children}
      </CardContent>
      {footer && <CardFooter className="border-t">{footer}</CardFooter>}
    </Card>
  )
}
