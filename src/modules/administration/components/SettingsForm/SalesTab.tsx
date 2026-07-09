import type { Control } from 'react-hook-form'

import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { PercentageField, TextField } from '@/shared/forms/fields'

export interface SalesTabProps {
  control: Control<TSettingsFormValues>
}

/** Tab 3 — Ventas (FDS-009 §8). */
export function SalesTab({ control }: SalesTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <PercentageField control={control} name="sales.defaultIvaRate" label="IVA por defecto" required />
      <PercentageField control={control} name="sales.maxDiscount" label="Descuento máximo permitido" required />
      <TextField
        control={control}
        name="sales.defaultCustomerName"
        label="Cliente por defecto"
        placeholder="Cliente de contado"
      />
      <TextField
        control={control}
        name="sales.invoiceNumberingPrefix"
        label="Prefijo de numeración de facturas"
        placeholder="FAC-"
      />
    </div>
  )
}
