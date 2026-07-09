import { formatCurrencyCOP } from '@/utils/currency'
import { cn } from '@/lib/utils'

export interface SaleSummaryProps {
  subtotal: number
  discounts: number
  taxes: number
  total: number
  itemCount: number
  className?: string
}

/**
 * Always-visible cart summary for the POS (FDS-006 §8). Must never scroll
 * out of view — the parent layout is responsible for pinning it.
 */
export function SaleSummary({ subtotal, discounts, taxes, total, itemCount, className }: SaleSummaryProps) {
  return (
    <div className={cn('space-y-2 rounded-card border bg-card p-4 shadow-card', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Productos</span>
        <span className="font-medium text-foreground tabular-nums">{itemCount}</span>
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span className="font-medium text-foreground tabular-nums">{formatCurrencyCOP(subtotal)}</span>
      </div>
      {discounts > 0 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Descuentos</span>
          <span className="font-medium text-destructive tabular-nums">-{formatCurrencyCOP(discounts)}</span>
        </div>
      )}
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Impuestos</span>
        <span className="font-medium text-foreground tabular-nums">{formatCurrencyCOP(taxes)}</span>
      </div>
      <div className="flex items-center justify-between border-t pt-2 text-base">
        <span className="font-semibold text-foreground">Total</span>
        <span className="font-bold text-foreground tabular-nums">{formatCurrencyCOP(total)}</span>
      </div>
    </div>
  )
}
