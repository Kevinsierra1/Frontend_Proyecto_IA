import { useFormContext, useWatch } from 'react-hook-form'

import { computeOrderTotals, type TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import { formatCurrencyCOP } from '@/utils/currency'

/** Sección 3 — Resumen: totales calculados automáticamente (FDS-005 §5). */
export function SummarySection() {
  const { control } = useFormContext<TPurchaseOrderFormValues>()
  const items = useWatch({ control, name: 'items' }) ?? []
  const totals = computeOrderTotals(items)

  return (
    <dl className="ml-auto grid w-full max-w-xs grid-cols-2 gap-y-2 text-sm sm:w-72">
      <dt className="text-muted-foreground">Subtotal</dt>
      <dd className="text-right text-foreground">{formatCurrencyCOP(totals.subtotal)}</dd>
      <dt className="text-muted-foreground">Descuentos</dt>
      <dd className="text-right text-foreground">-{formatCurrencyCOP(totals.discounts)}</dd>
      <dt className="text-muted-foreground">Impuestos</dt>
      <dd className="text-right text-foreground">{formatCurrencyCOP(totals.taxes)}</dd>
      <dt className="border-t pt-2 font-semibold text-foreground">Total</dt>
      <dd className="border-t pt-2 text-right text-lg font-semibold text-foreground">
        {formatCurrencyCOP(totals.total)}
      </dd>
    </dl>
  )
}
