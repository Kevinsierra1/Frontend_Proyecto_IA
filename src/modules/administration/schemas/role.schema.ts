import { z } from 'zod'

import { EPermissionAction, ERoleStatus } from '@/modules/administration/types/role.types'

export const roleSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(60),
  description: z.string().max(300).nullable(),
  status: z.enum(ERoleStatus),
  permissions: z.record(z.string(), z.array(z.enum(EPermissionAction))),
})

export type TRoleFormValues = z.infer<typeof roleSchema>

export const ROLE_FORM_DEFAULT_VALUES: TRoleFormValues = {
  name: '',
  description: null,
  status: ERoleStatus.ACTIVE,
  permissions: {},
}
