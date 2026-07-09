export const EUserStatus = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  BLOCKED: 'blocked',
} as const
export type EUserStatus = (typeof EUserStatus)[keyof typeof EUserStatus]

/** Full user record as returned by the API. */
export interface IUser {
  id: string
  username: string
  firstName: string
  lastName: string
  document: string | null
  phone: string | null
  email: string
  roleId: string
  roleName: string
  status: EUserStatus
  mustChangePassword: boolean
  twoFactorEnabled: boolean
  avatarUrl: string | null
  lastLoginAt: string | null
  createdAt: string
}

/** Denormalized row shape used by the users DataTable. */
export interface IUserListItem {
  id: string
  username: string
  fullName: string
  email: string
  roleName: string
  status: EUserStatus
  lastLoginAt: string | null
}

export interface IUserFilters {
  search: string
  roleId: string | null
  status: EUserStatus | null
  createdFrom: string | null
  createdTo: string | null
}

export interface IRoleOption {
  id: string
  name: string
}
