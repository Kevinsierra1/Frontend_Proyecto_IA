import { Mail } from 'lucide-react'
import type { Control } from 'react-hook-form'

import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'
import { PhoneField, TextField } from '@/shared/forms/fields'

export interface ContactTabProps {
  control: Control<TCustomerFormValues>
}

/** Tab 2 — Contacto (FDS-008 §3). */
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
        placeholder="cliente@correo.com"
        icon={<Mail className="size-4" />}
        className="sm:col-span-2"
      />
    </div>
  )
}
