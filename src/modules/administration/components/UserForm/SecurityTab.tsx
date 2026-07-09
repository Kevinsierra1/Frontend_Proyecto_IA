import type { Control } from 'react-hook-form'

import { USER_STATUS_OPTIONS } from '@/modules/administration/constants/admin.constants'
import { useRoleOptions } from '@/modules/administration/hooks'
import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'
import { SelectField, SwitchField } from '@/shared/forms/fields'

export interface SecurityTabProps {
  control: Control<TUserFormValues>
}

/** Tab 3 — Seguridad (FDS-009 §5). */
export function SecurityTab({ control }: SecurityTabProps) {
  const { data: roleOptions = [] } = useRoleOptions()

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <SelectField
        control={control}
        name="roleId"
        label="Rol"
        required
        options={roleOptions.map((role) => ({ value: role.id, label: role.name }))}
      />
      <SelectField control={control} name="status" label="Estado" required options={USER_STATUS_OPTIONS} />
      <SwitchField
        control={control}
        name="mustChangePassword"
        label="Cambio obligatorio de contraseña"
        helperText="El usuario deberá definir una nueva contraseña en su próximo inicio de sesión."
        className="sm:col-span-2"
      />
      <SwitchField
        control={control}
        name="twoFactorEnabled"
        label="Autenticación de dos factores"
        helperText="Preparado para una futura implementación."
        className="sm:col-span-2"
      />
    </div>
  )
}
