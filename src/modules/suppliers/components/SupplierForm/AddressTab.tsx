import type { Control } from 'react-hook-form'

import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { TextField } from '@/shared/forms/fields'

export interface AddressTabProps {
  control: Control<TSupplierFormValues>
}

/** Tab 3 — Dirección (FDS-008 §5). */
export function AddressTab({ control }: AddressTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="country" label="País" placeholder="Colombia" />
      <TextField control={control} name="department" label="Departamento" placeholder="Antioquia" />
      <TextField control={control} name="city" label="Ciudad" placeholder="Medellín" />
      <TextField control={control} name="address" label="Dirección" placeholder="Calle 10 # 20-30" />
    </div>
  )
}
