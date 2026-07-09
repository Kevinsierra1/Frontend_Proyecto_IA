import type { Control } from 'react-hook-form'

import { CUSTOMER_DOCUMENT_TYPE_OPTIONS, CUSTOMER_STATUS_OPTIONS } from '@/modules/customers/constants/customer.constants'
import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'
import { DateField, SelectField, TextField } from '@/shared/forms/fields'

export interface PersonalInfoTabProps {
  control: Control<TCustomerFormValues>
}

/** Tab 1 — Información Personal (FDS-008 §3). */
export function PersonalInfoTab({ control }: PersonalInfoTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField control={control} name="document" label="Documento" placeholder="1234567890" required />
      <SelectField
        control={control}
        name="documentType"
        label="Tipo de documento"
        options={CUSTOMER_DOCUMENT_TYPE_OPTIONS}
        required
      />
      <TextField control={control} name="firstName" label="Nombre" placeholder="Juan" required />
      <TextField control={control} name="lastName" label="Apellidos" placeholder="Pérez García" required />
      <DateField control={control} name="birthDate" label="Fecha de nacimiento" maxDate={new Date()} />
      <SelectField control={control} name="status" label="Estado" options={CUSTOMER_STATUS_OPTIONS} required />
    </div>
  )
}
