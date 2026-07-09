import { Mail } from 'lucide-react'
import type { Control } from 'react-hook-form'

import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { PhoneField, TextField } from '@/shared/forms/fields'

export interface CompanyTabProps {
  control: Control<TSettingsFormValues>
}

/** Tab 1 — Empresa (FDS-009 §8). */
export function CompanyTab({ control }: CompanyTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="company.name" label="Nombre" placeholder="SmartLiquor S.A.S." required />
      <TextField control={control} name="company.nit" label="NIT" placeholder="900123456-7" required />
      <TextField control={control} name="company.address" label="Dirección" placeholder="Calle 10 # 20-30" />
      <PhoneField control={control} name="company.phone" label="Teléfono" />
      <TextField
        control={control}
        name="company.email"
        label="Correo"
        type="email"
        icon={<Mail className="size-4" />}
      />
      <TextField control={control} name="company.logoUrl" label="URL del logo" placeholder="https://..." />
    </div>
  )
}
