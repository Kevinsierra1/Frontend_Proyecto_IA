import type { IListUsersParams } from './users.service'
import type { IListRolesParams } from './roles.service'
import type { IListAuditLogParams } from './audit.service'

export const usersKeys = {
  all: ['admin', 'users'] as const,
  lists: () => [...usersKeys.all, 'list'] as const,
  list: (params: IListUsersParams) => [...usersKeys.lists(), params] as const,
  details: () => [...usersKeys.all, 'detail'] as const,
  detail: (id: string) => [...usersKeys.details(), id] as const,
  roleOptions: ['admin', 'role-options'] as const,
}

export const rolesKeys = {
  all: ['admin', 'roles'] as const,
  lists: () => [...rolesKeys.all, 'list'] as const,
  list: (params: IListRolesParams) => [...rolesKeys.lists(), params] as const,
  details: () => [...rolesKeys.all, 'detail'] as const,
  detail: (id: string) => [...rolesKeys.details(), id] as const,
}

export const auditKeys = {
  all: ['admin', 'audit'] as const,
  list: (params: IListAuditLogParams) => [...auditKeys.all, 'list', params] as const,
}

export const settingsKeys = {
  all: ['admin', 'settings'] as const,
}
