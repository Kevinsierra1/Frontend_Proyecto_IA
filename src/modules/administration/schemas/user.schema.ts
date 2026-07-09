import { z } from 'zod'

import { EUserStatus } from '@/modules/administration/types/user.types'

export const userSchema = z.object({
  // Información Personal
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(100),
  lastName: z.string().min(2, 'Los apellidos deben tener al menos 2 caracteres.').max(100),
  document: z.string().max(30).nullable(),
  phone: z.string().max(20).nullable(),

  // Cuenta
  email: z.string().min(1, 'El correo es obligatorio.').email('Correo electrónico inválido.'),
  username: z.string().min(3, 'El usuario debe tener al menos 3 caracteres.').max(50),
  temporaryPassword: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres.').nullable(),

  // Seguridad
  roleId: z.string().min(1, 'Selecciona un rol.'),
  status: z.enum(EUserStatus),
  mustChangePassword: z.boolean(),
  twoFactorEnabled: z.boolean(),
})

export type TUserFormValues = z.infer<typeof userSchema>

export const USER_FORM_DEFAULT_VALUES: TUserFormValues = {
  firstName: '',
  lastName: '',
  document: null,
  phone: null,
  email: '',
  username: '',
  temporaryPassword: null,
  roleId: '',
  status: EUserStatus.ACTIVE,
  mustChangePassword: true,
  twoFactorEnabled: false,
}
