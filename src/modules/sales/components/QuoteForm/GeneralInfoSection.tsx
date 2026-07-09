import * as React from 'react'
import type { Control } from 'react-hook-form'

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateField, TextareaField } from '@/shared/forms/fields'
import { useCustomerOptions } from '@/modules/sales/hooks'
import type { TQuoteFormValues } from '@/modules/sales/schemas/quote.schema'

export interface GeneralInfoSectionProps {
  control: Control<TQuoteFormValues>
}

/** Sección 1 — Información General de la cotización. */
export function GeneralInfoSection({ control }: GeneralInfoSectionProps) {
  const [customerSearch, setCustomerSearch] = React.useState('')
  const { data: customerOptions = [], isLoading } = useCustomerOptions(customerSearch)

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <FormField
        control={control}
        name="customerId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>
              Cliente <span className="text-destructive">*</span>
            </FormLabel>
            <FormControl>
              <Combobox
                options={customerOptions.map((option) => ({ value: option.id, label: option.name }))}
                value={field.value || null}
                onChange={(value) => field.onChange(value ?? '')}
                onSearchChange={setCustomerSearch}
                loading={isLoading}
                placeholder="Busca un cliente"
                searchPlaceholder="Buscar por nombre o documento..."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <DateField control={control} name="date" label="Fecha" required />
      <DateField control={control} name="validUntil" label="Válida hasta" required />

      <TextareaField
        control={control}
        name="notes"
        label="Observaciones"
        rows={3}
        className="sm:col-span-2"
      />
    </div>
  )
}
