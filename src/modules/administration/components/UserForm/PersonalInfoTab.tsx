import type { Control } from 'react-hook-form'

import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'
import { PhoneField, TextField } from '@/shared/forms/fields'

export interface PersonalInfoTabProps {
  control: Control<TUserFormValues>
}

/** Tab 1 — Información Personal (FDS-009 §5). */
export function PersonalInfoTab({ control }: PersonalInfoTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="firstName" label="Nombre" placeholder="Juan" required />
      <TextField control={control} name="lastName" label="Apellidos" placeholder="Pérez García" required />
      <TextField control={control} name="document" label="Documento" placeholder="1234567890" />
      <PhoneField control={control} name="phone" label="Teléfono" />
    </div>
  )
}
