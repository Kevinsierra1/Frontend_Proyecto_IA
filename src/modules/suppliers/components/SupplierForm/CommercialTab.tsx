import type { Control } from 'react-hook-form'

import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { TextareaField, TextField } from '@/shared/forms/fields'

export interface CommercialTabProps {
  control: Control<TSupplierFormValues>
}

/** Tab 4 — Comercial (FDS-008 §5): condiciones de pago y tiempo de entrega. */
export function CommercialTab({ control }: CommercialTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="paymentTerms" label="Condiciones de pago" placeholder="30 días" />
      <TextField control={control} name="deliveryTime" label="Tiempo de entrega" placeholder="3-5 días hábiles" />
      <TextareaField
        control={control}
        name="notes"
        label="Observaciones"
        rows={4}
        maxLength={1000}
        className="sm:col-span-2"
      />
    </div>
  )
}
