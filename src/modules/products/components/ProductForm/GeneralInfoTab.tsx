import type { Control } from 'react-hook-form'

import { PRODUCT_STATUS_OPTIONS } from '@/modules/products/constants/product.constants'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { BarcodeField, SelectField, TextField, TextareaField } from '@/shared/forms/fields'

export interface GeneralInfoTabProps {
  control: Control<TProductFormValues>
}

/** Tab 1 — Información General (FDS-003 §6). */
export function GeneralInfoTab({ control }: GeneralInfoTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="name" label="Nombre" placeholder="Jack Daniel's 750 ml" required />
      <TextField control={control} name="sku" label="SKU" placeholder="JD-750" required />
      <BarcodeField control={control} name="barcode" label="Código de barras" />
      <SelectField
        control={control}
        name="status"
        label="Estado"
        options={PRODUCT_STATUS_OPTIONS}
        required
      />
      <TextareaField
        control={control}
        name="description"
        label="Descripción"
        placeholder="Notas comerciales sobre el producto"
        className="sm:col-span-2"
        rows={4}
        maxLength={1000}
      />
    </div>
  )
}
