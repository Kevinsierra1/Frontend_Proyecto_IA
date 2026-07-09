import * as React from 'react'
import type { Control } from 'react-hook-form'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateField, SelectField, TextareaField } from '@/shared/forms/fields'
import { useSupplierOptions } from '@/modules/purchases/hooks'
import type { TPurchaseOrderFormValues } from '@/modules/purchases/schemas/purchase-order.schema'
import { ECurrency } from '@/modules/purchases/types/purchase.types'

export interface GeneralInfoSectionProps {
  control: Control<TPurchaseOrderFormValues>
}

const CURRENCY_OPTIONS = [
  { value: ECurrency.COP, label: 'Peso colombiano (COP)' },
  { value: ECurrency.USD, label: 'Dólar estadounidense (USD)' },
]

/** Sección 1 — Información General (FDS-005 §5). */
export function GeneralInfoSection({ control }: GeneralInfoSectionProps) {
  const [supplierSearch, setSupplierSearch] = React.useState('')
  const { data: supplierOptions = [], isLoading } = useSupplierOptions(supplierSearch)

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <FormField
        control={control}
        name="supplierId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Proveedor <span className="text-destructive">*</span>
            </FormLabel>
            <FormControl>
              <Combobox
                options={supplierOptions.map((option) => ({ value: option.id, label: option.name }))}
                value={field.value || null}
                onChange={(value) => field.onChange(value ?? '')}
                onSearchChange={setSupplierSearch}
                loading={isLoading}
                placeholder="Busca un proveedor"
                searchPlaceholder="Buscar por nombre o NIT..."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <SelectField control={control} name="currency" label="Moneda" required options={CURRENCY_OPTIONS} />

      <DateField control={control} name="date" label="Fecha" required />
      <DateField control={control} name="estimatedDeliveryDate" label="Fecha estimada de entrega" />

      <TextareaField
        control={control}
        name="notes"
        label="Observaciones"
        className="sm:col-span-2"
        rows={3}
      />
    </div>
  )
}
