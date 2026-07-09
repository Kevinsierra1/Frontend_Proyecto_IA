import { type Control, useWatch } from 'react-hook-form'

import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { MoneyField, PercentageField } from '@/shared/forms/fields'

export interface CommercialTabProps {
  control: Control<TProductFormValues>
}

function computeMargin(purchasePrice: number, salePrice: number): number {
  if (purchasePrice <= 0) return 0
  return ((salePrice - purchasePrice) / purchasePrice) * 100
}

/** Tab 3 — Comercial (FDS-003 §6): Costo, Margen (calculado), Precio Venta, IVA, Descuento Máximo. */
export function CommercialTab({ control }: CommercialTabProps) {
  const purchasePrice = useWatch({ control, name: 'purchasePrice' })
  const salePrice = useWatch({ control, name: 'salePrice' })
  const margin = computeMargin(purchasePrice, salePrice)

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <MoneyField control={control} name="purchasePrice" label="Precio de compra" required />
      <MoneyField control={control} name="salePrice" label="Precio de venta" required />

      <div className="space-y-1.5 sm:col-span-2">
        <p className="text-sm font-medium text-foreground">Margen calculado</p>
        <p
          className={
            margin >= 0
              ? 'text-2xl font-semibold text-success'
              : 'text-2xl font-semibold text-destructive'
          }
        >
          {margin.toFixed(1)}%
        </p>
        <p className="text-xs text-muted-foreground">
          Se calcula automáticamente a partir del precio de compra y venta.
        </p>
      </div>

      <PercentageField control={control} name="ivaRate" label="IVA" required />
      <PercentageField control={control} name="maxDiscount" label="Descuento máximo autorizado" />
    </div>
  )
}
