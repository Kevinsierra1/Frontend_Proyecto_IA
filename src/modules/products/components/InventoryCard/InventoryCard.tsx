import { Boxes } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export interface InventoryCardProps {
  currentStock: number
}

/** Current stock, resolved server-side against the store's default warehouse (`GET
 * /products/{id}/summary`) — same real number the POS uses. Min/max thresholds and lot/expiration
 * flags were removed: nothing in this backend tracks them per product yet. */
export function InventoryCard({ currentStock }: InventoryCardProps) {
  return (
    <Card className="gap-3 py-5">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-medium text-muted-foreground">Inventario</CardTitle>
        <Boxes className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold text-foreground">{currentStock}</span>
          <span className="text-sm text-muted-foreground">unidades disponibles</span>
        </div>
      </CardContent>
    </Card>
  )
}
