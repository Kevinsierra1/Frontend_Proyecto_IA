import type { RouteObject } from 'react-router'

export const administrationRoutes: RouteObject[] = [
  {
    index: true,
    lazy: async () => {
      const { UsersListPage } = await import('./pages/UsersListPage')
      return { Component: UsersListPage }
    },
  },
  {
    path: 'users',
    lazy: async () => {
      const { UsersListPage } = await import('./pages/UsersListPage')
      return { Component: UsersListPage }
    },
  },
  {
    path: 'users/new',
    lazy: async () => {
      const { UserFormPage } = await import('./pages/UserFormPage')
      return { Component: UserFormPage }
    },
  },
  {
    path: 'users/:id',
    lazy: async () => {
      const { UserDetailPage } = await import('./pages/UserDetailPage')
      return { Component: UserDetailPage }
    },
  },
  {
    path: 'users/:id/edit',
    lazy: async () => {
      const { UserFormPage } = await import('./pages/UserFormPage')
      return { Component: UserFormPage }
    },
  },
  {
    path: 'roles',
    lazy: async () => {
      const { RolesListPage } = await import('./pages/RolesListPage')
      return { Component: RolesListPage }
    },
  },
  {
    path: 'roles/new',
    lazy: async () => {
      const { RoleFormPage } = await import('./pages/RoleFormPage')
      return { Component: RoleFormPage }
    },
  },
  {
    path: 'roles/:id/edit',
    lazy: async () => {
      const { RoleFormPage } = await import('./pages/RoleFormPage')
      return { Component: RoleFormPage }
    },
  },
  {
    path: 'permissions',
    lazy: async () => {
      const { PermissionsPage } = await import('./pages/PermissionsPage')
      return { Component: PermissionsPage }
    },
  },
  {
    path: 'audit',
    lazy: async () => {
      const { AuditLogPage } = await import('./pages/AuditLogPage')
      return { Component: AuditLogPage }
    },
  },
  {
    path: 'settings',
    lazy: async () => {
      const { SettingsPage } = await import('./pages/SettingsPage')
      return { Component: SettingsPage }
    },
  },
]
