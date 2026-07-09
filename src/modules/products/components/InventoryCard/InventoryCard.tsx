import { Boxes } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

export interface InventoryCardProps {
  currentStock: number
  minStock: number
  maxStock: number
  tracksLots: boolean
  tracksExpiration: boolean
  allowsFractioning: boolean
}

/** Compact inventory summary — current vs. min/max stock and lot/expiration flags. */
export function InventoryCard({
  currentStock,
  minStock,
  maxStock,
  tracksLots,
  tracksExpiration,
  allowsFractioning,
}: InventoryCardProps) {
  const isCritical = currentStock <= minStock
  const range = Math.max(maxStock, 1)
  const percentage = Math.min(100, (currentStock / range) * 100)

  return (
    <Card className="gap-3 py-5">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium text-muted-foreground">Inventario</CardTitle>
        <Boxes className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-foreground">{currentStock}</span>
          {isCritical && <span className="text-xs font-medium text-destructive">Stock crítico</span>}
        </div>
        <Progress
          value={percentage}
          className={cn(isCritical && '[&>[data-slot=progress-indicator]]:bg-destructive')}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Mín: {minStock}</span>
          <span>Máx: {maxStock}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tracksLots && <Badge variant="info">Controla lotes</Badge>}
          {tracksExpiration && <Badge variant="warning">Controla vencimiento</Badge>}
          {allowsFractioning && <Badge variant="neutral">Fraccionable</Badge>}
        </div>
      </CardContent>
    </Card>
  )
}
