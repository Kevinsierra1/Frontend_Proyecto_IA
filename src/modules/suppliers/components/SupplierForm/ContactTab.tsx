import { Mail } from 'lucide-react'
import type { Control } from 'react-hook-form'

import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { PhoneField, TextField } from '@/shared/forms/fields'

export interface ContactTabProps {
  control: Control<TSupplierFormValues>
}

/** Tab 2 — Contacto (FDS-008 §5). */
export function ContactTab({ control }: ContactTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <PhoneField control={control} name="phone" label="Teléfono" />
      <PhoneField control={control} name="mobile" label="Celular" placeholder="300 000 0000" />
      <TextField
        control={control}
        name="email"
        label="Correo"
        type="email"
        placeholder="ventas@proveedor.com"
        icon={<Mail className="size-4" />}
        className="sm:col-span-2"
      />
    </div>
  )
}
