import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrencyCOP } from '@/utils/currency'

export interface PriceCardProps {
  price: number
  /** Real margin/profitability come from `GET /products/{id}/summary` (computed from actual FIFO
   * lot costs) — omitted while the summary hasn't loaded yet. */
  margin?: number
  profitability?: number
}

/** Compact pricing summary — sale price plus the real, backend-computed margin (not a client-side
 * guess from a fake "purchase price" field the product doesn't have). */
export function PriceCard({ price, margin, profitability }: PriceCardProps) {
  return (
    <Card className="gap-3 py-5">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">Precio</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-foreground">{formatCurrencyCOP(price)}</span>
          {typeof profitability === 'number' && (
            <span
              className={
                profitability >= 0
                  ? 'text-xs font-medium text-success'
                  : 'text-xs font-medium text-destructive'
              }
            >
              {profitability >= 0 ? '+' : ''}
              {profitability.toFixed(1)}% rentabilidad
            </span>
          )}
        </div>
        {typeof margin === 'number' && (
          <dl className="grid grid-cols-2 gap-y-1.5 text-sm">
            <dt className="text-muted-foreground">Margen (vs. costo promedio)</dt>
            <dd className="text-right font-medium text-foreground">{formatCurrencyCOP(margin)}</dd>
          </dl>
        )}
      </CardContent>
    </Card>
  )
}
