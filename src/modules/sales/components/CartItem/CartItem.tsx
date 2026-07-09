import { Minus, Package, Plus, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { ICartLine } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface CartItemProps {
  line: ICartLine
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (id: string) => void
}

/**
 * A single cart row in the POS (FDS-006 §6): image, name, presentation,
 * editable quantity with quick +/- actions, unit price and subtotal.
 */
export function CartItem({ line, onQuantityChange, onRemove }: CartItemProps) {
  const subtotal = line.quantity * line.unitPrice * (1 - line.discount / 100)
  const atMaxStock = line.quantity >= line.stock

  return (
    <div className="flex gap-3 py-3">
      {line.imageUrl ? (
        <img src={line.imageUrl} alt={line.productName} className="size-12 shrink-0 rounded-sm border object-cover" />
      ) : (
        <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
          <Package className="size-5" />
        </div>
      )}

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{line.productName}</p>
            <p className="text-xs text-muted-foreground">{line.presentationName}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-6 shrink-0 text-muted-foreground hover:text-destructive"
            aria-label={`Eliminar ${line.productName} del carrito`}
            onClick={() => onRemove(line.id)}
          >
            <X className="size-3.5" />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border p-0.5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-6 rounded-full"
              disabled={line.quantity <= 1}
              aria-label="Disminuir cantidad"
              onClick={() => onQuantityChange(line.id, line.quantity - 1)}
            >
              <Minus className="size-3" />
            </Button>
            <span className="w-6 text-center text-sm font-medium tabular-nums">{line.quantity}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-6 rounded-full"
              disabled={atMaxStock}
              aria-label="Aumentar cantidad"
              onClick={() => onQuantityChange(line.id, line.quantity + 1)}
            >
              <Plus className="size-3" />
            </Button>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold text-foreground">{formatCurrencyCOP(subtotal)}</p>
            <p className="text-[11px] text-muted-foreground">{formatCurrencyCOP(line.unitPrice)} c/u</p>
          </div>
        </div>
      </div>
    </div>
  )
}
