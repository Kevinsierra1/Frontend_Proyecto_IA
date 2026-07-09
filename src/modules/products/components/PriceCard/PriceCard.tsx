import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrencyCOP } from '@/utils/currency'

export interface PriceCardProps {
  purchasePrice: number
  salePrice: number
  ivaRate: number
  maxDiscount?: number
}

function computeMargin(purchasePrice: number, salePrice: number): number {
  if (purchasePrice <= 0) return 0
  return ((salePrice - purchasePrice) / purchasePrice) * 100
}

/** Compact pricing summary — cost, computed margin, sale price and IVA. */
export function PriceCard({ purchasePrice, salePrice, ivaRate, maxDiscount }: PriceCardProps) {
  const margin = computeMargin(purchasePrice, salePrice)

  return (
    <Card className="gap-3 py-5">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">Precios</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-foreground">{formatCurrencyCOP(salePrice)}</span>
          <span className="text-xs font-medium text-success">+{margin.toFixed(1)}% margen</span>
        </div>
        <dl className="grid grid-cols-2 gap-y-1.5 text-sm">
          <dt className="text-muted-foreground">Precio de compra</dt>
          <dd className="text-right font-medium text-foreground">{formatCurrencyCOP(purchasePrice)}</dd>
          <dt className="text-muted-foreground">IVA</dt>
          <dd className="text-right font-medium text-foreground">{ivaRate}%</dd>
          {typeof maxDiscount === 'number' && (
            <>
              <dt className="text-muted-foreground">Descuento máximo</dt>
              <dd className="text-right font-medium text-foreground">{maxDiscount}%</dd>
            </>
          )}
        </dl>
      </CardContent>
    </Card>
  )
}
