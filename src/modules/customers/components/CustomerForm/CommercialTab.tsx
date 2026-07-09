import type { Control } from 'react-hook-form'

import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'
import { MoneyField, SwitchField, TextareaField } from '@/shared/forms/fields'

export interface CommercialTabProps {
  control: Control<TCustomerFormValues>
}

/** Tab 4 — Comercial (FDS-008 §3). */
export function CommercialTab({ control }: CommercialTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <SwitchField
        control={control}
        name="isFrequent"
        label="Cliente frecuente"
        helperText="Se destacará en el punto de venta y en los listados."
        className="sm:col-span-2"
      />
      <MoneyField control={control} name="creditLimit" label="Cupo de crédito" />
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
