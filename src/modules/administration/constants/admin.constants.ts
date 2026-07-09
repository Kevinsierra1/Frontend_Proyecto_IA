import { EAuditResult } from '@/modules/administration/types/audit.types'
import { EPermissionAction, ERoleStatus } from '@/modules/administration/types/role.types'
import { EUserStatus } from '@/modules/administration/types/user.types'

export const USER_STATUS_LABEL: Record<EUserStatus, string> = {
  [EUserStatus.ACTIVE]: 'Activo',
  [EUserStatus.INACTIVE]: 'Inactivo',
  [EUserStatus.BLOCKED]: 'Bloqueado',
}

export const USER_STATUS_VARIANT: Record<EUserStatus, 'success' | 'neutral' | 'danger'> = {
  [EUserStatus.ACTIVE]: 'success',
  [EUserStatus.INACTIVE]: 'neutral',
  [EUserStatus.BLOCKED]: 'danger',
}

export const USER_STATUS_OPTIONS = Object.values(EUserStatus).map((value) => ({
  value,
  label: USER_STATUS_LABEL[value],
}))

export const ROLE_STATUS_LABEL: Record<ERoleStatus, string> = {
  [ERoleStatus.ACTIVE]: 'Activo',
  [ERoleStatus.INACTIVE]: 'Inactivo',
}

export const ROLE_STATUS_VARIANT: Record<ERoleStatus, 'success' | 'neutral'> = {
  [ERoleStatus.ACTIVE]: 'success',
  [ERoleStatus.INACTIVE]: 'neutral',
}

export const ROLE_STATUS_OPTIONS = Object.values(ERoleStatus).map((value) => ({
  value,
  label: ROLE_STATUS_LABEL[value],
}))

export const PERMISSION_ACTION_LABEL: Record<EPermissionAction, string> = {
  [EPermissionAction.VIEW]: 'Ver',
  [EPermissionAction.CREATE]: 'Crear',
  [EPermissionAction.EDIT]: 'Editar',
  [EPermissionAction.DELETE]: 'Eliminar',
  [EPermissionAction.EXPORT]: 'Exportar',
}

export const PERMISSION_ACTIONS = Object.values(EPermissionAction)

export interface IPermissionModuleConfig {
  key: string
  label: string
}

/** The modules a role's permissions can be scoped to (FDS-009 §7). */
export const PERMISSION_MODULES: IPermissionModuleConfig[] = [
  { key: 'products', label: 'Productos' },
  { key: 'inventory', label: 'Inventario' },
  { key: 'purchases', label: 'Compras' },
  { key: 'sales', label: 'Ventas' },
  { key: 'customers', label: 'Clientes' },
  { key: 'suppliers', label: 'Proveedores' },
  { key: 'billing', label: 'Facturación' },
  { key: 'payments', label: 'Pagos' },
  { key: 'reports', label: 'Reportes' },
  { key: 'administration', label: 'Administración' },
]

export const AUDIT_RESULT_LABEL: Record<EAuditResult, string> = {
  [EAuditResult.SUCCESS]: 'Exitoso',
  [EAuditResult.FAILURE]: 'Fallido',
}

export const AUDIT_RESULT_VARIANT: Record<EAuditResult, 'success' | 'danger'> = {
  [EAuditResult.SUCCESS]: 'success',
  [EAuditResult.FAILURE]: 'danger',
}

export const AUDIT_RESULT_OPTIONS = Object.values(EAuditResult).map((value) => ({
  value,
  label: AUDIT_RESULT_LABEL[value],
}))

export const DEFAULT_ADMIN_PAGE_SIZE = 10
