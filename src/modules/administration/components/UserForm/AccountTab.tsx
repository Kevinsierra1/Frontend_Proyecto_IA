import { Mail } from 'lucide-react'
import type { Control } from 'react-hook-form'

import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'
import { PasswordField, TextField } from '@/shared/forms/fields'

export interface AccountTabProps {
  control: Control<TUserFormValues>
  isEditMode: boolean
}

/** Tab 2 — Cuenta (FDS-009 §5). Password is only set on create — edits go through "Restablecer contraseña". */
export function AccountTab({ control, isEditMode }: AccountTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <TextField
        control={control}
        name="email"
        label="Correo"
        type="email"
        placeholder="usuario@smartliquor.com"
        icon={<Mail className="size-4" />}
        required
      />
      <TextField control={control} name="username" label="Usuario" placeholder="jperez" required />
      {!isEditMode && (
        <PasswordField
          control={control}
          name="temporaryPassword"
          label="Contraseña temporal"
          autoComplete="new-password"
          helperText="El usuario deberá cambiarla si el cambio obligatorio está activado."
          required
          className="sm:col-span-2"
        />
      )}
    </div>
  )
}
