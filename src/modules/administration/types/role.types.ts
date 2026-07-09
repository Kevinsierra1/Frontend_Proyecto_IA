export const ERoleStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const
export type ERoleStatus = (typeof ERoleStatus)[keyof typeof ERoleStatus]

export const EPermissionAction = {
  VIEW: 'view',
  CREATE: 'create',
  EDIT: 'edit',
  DELETE: 'delete',
  EXPORT: 'export',
} as const
export type EPermissionAction = (typeof EPermissionAction)[keyof typeof EPermissionAction]

/** Maps a module key (e.g. `products`) to the actions granted within it. */
export type TPermissionsMap = Record<string, EPermissionAction[]>

/** Full role record as returned by the API. */
export interface IRole {
  id: string
  name: string
  description: string | null
  status: ERoleStatus
  userCount: number
  permissions: TPermissionsMap
  createdAt: string
}

/** Denormalized row shape used by the roles DataTable. */
export interface IRoleListItem {
  id: string
  name: string
  userCount: number
  permissionCount: number
  status: ERoleStatus
}

export interface IRoleFilters {
  search: string
  status: ERoleStatus | null
}
