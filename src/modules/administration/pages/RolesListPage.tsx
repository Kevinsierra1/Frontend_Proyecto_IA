import * as React from 'react'
import { useNavigate } from 'react-router'
import { Eye, Plus, Power } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { RoleCard } from '@/modules/administration/components'
import { ROLE_STATUS_OPTIONS } from '@/modules/administration/constants/admin.constants'
import { useDeactivateRole, useRoleQueryParams, useRoles } from '@/modules/administration/hooks'
import { ERoleStatus, type IRoleListItem } from '@/modules/administration/types/role.types'
import { buildRolesColumns } from './roles-columns'

const ALL_VALUE = 'all'

export function RolesListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useRoleQueryParams()
  const { data, isLoading } = useRoles(params)

  const deactivateRole = useDeactivateRole()
  const [roleToDeactivate, setRoleToDeactivate] = React.useState<IRoleListItem | null>(null)

  const buildActions = (role: IRoleListItem): ActionsDropdownAction[] => [
    { label: 'Ver / Editar', icon: Eye, onClick: () => void navigate(`/admin/roles/${role.id}/edit`) },
    {
      label: 'Desactivar',
      icon: Power,
      variant: 'destructive',
      separatorBefore: true,
      disabled: role.status === ERoleStatus.INACTIVE,
      onClick: () => setRoleToDeactivate(role),
    },
  ]

  const columns = buildRolesColumns({ renderActions: (role) => <ActionsDropdown actions={buildActions(role)} /> })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles"
        description="Administra los roles y sus permisos dentro del ERP."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/admin/roles/new')}>
            Nuevo rol
          </Button>
        }
      />

      <Content>
        {isDesktop ? (
          <DataTable
            columns={columns}
            data={data?.data ?? []}
            isLoading={isLoading}
            manualFiltering
            initialSearchValue={params.search}
            onSearchChange={(search) => setParams({ search })}
            searchPlaceholder="Buscar por nombre de rol..."
            filters={
              <Select
                value={params.status ?? ALL_VALUE}
                onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as ERoleStatus) })}
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                  {ROLE_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
            onRowClick={(role) => navigate(`/admin/roles/${role.id}/edit`)}
            emptyState={{
              title: 'Aún no existen roles registrados.',
              description: 'Crea el primer rol para asignar permisos a tus usuarios.',
              action: <Button onClick={() => navigate('/admin/roles/new')}>Crear primer rol</Button>,
            }}
            serverPagination={{
              pageIndex: params.page - 1,
              pageSize: params.pageSize,
              pageCount: data?.meta?.totalPages ?? 0,
              totalCount: data?.meta?.total ?? 0,
              onPageIndexChange: (pageIndex) => setParams({ page: pageIndex + 1 }),
              onPageSizeChange: (pageSize) => setParams({ pageSize, page: 1 }),
            }}
          />
        ) : (
          <div className="space-y-3">
            {(data?.data ?? []).map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        )}
      </Content>

      <ConfirmDialog
        open={Boolean(roleToDeactivate)}
        onOpenChange={(open) => !open && setRoleToDeactivate(null)}
        title={`¿Desactivar el rol "${roleToDeactivate?.name}"?`}
        description="Los usuarios con este rol perderán los permisos asociados. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateRole.isPending}
        onConfirm={() => {
          if (!roleToDeactivate) return
          deactivateRole.mutate(roleToDeactivate.id, { onSuccess: () => setRoleToDeactivate(null) })
        }}
      />
    </div>
  )
}
