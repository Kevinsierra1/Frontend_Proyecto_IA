import type { Control } from 'react-hook-form'

import { SUPPLIER_STATUS_OPTIONS } from '@/modules/suppliers/constants/supplier.constants'
import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { SelectField, TextField } from '@/shared/forms/fields'

export interface GeneralInfoTabProps {
  control: Control<TSupplierFormValues>
}

/** Tab 1 — Información General (FDS-008 §5). */
export function GeneralInfoTab({ control }: GeneralInfoTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="nit" label="NIT" placeholder="900123456-7" required />
      <SelectField control={control} name="status" label="Estado" options={SUPPLIER_STATUS_OPTIONS} required />
      <TextField
        control={control}
        name="name"
        label="Razón social"
        placeholder="Distribuidora Nacional S.A.S."
        required
        className="sm:col-span-2"
      />
      <TextField control={control} name="contactName" label="Contacto comercial" placeholder="María Gómez" />
    </div>
  )
}
