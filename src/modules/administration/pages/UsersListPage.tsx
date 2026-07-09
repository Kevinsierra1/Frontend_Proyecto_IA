import * as React from 'react'
import { useNavigate } from 'react-router'
import { Ban, CheckCircle, Eye, KeyRound, Pencil, Power } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { UserCard } from '@/modules/administration/components'
import { USER_STATUS_OPTIONS } from '@/modules/administration/constants/admin.constants'
import {
  useActivateUser,
  useBlockUser,
  useDeactivateUser,
  useResetUserPassword,
  useRoleOptions,
  useUserQueryParams,
  useUsers,
} from '@/modules/administration/hooks'
import { EUserStatus, type IUserListItem } from '@/modules/administration/types/user.types'
import { buildUsersColumns } from './users-columns'

const ALL_VALUE = 'all'

type TConfirmAction = 'block' | 'deactivate'

export function UsersListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useUserQueryParams()
  const { data, isLoading } = useUsers(params)
  const { data: roleOptions = [] } = useRoleOptions()

  const resetPassword = useResetUserPassword()
  const blockUser = useBlockUser()
  const activateUser = useActivateUser()
  const deactivateUser = useDeactivateUser()

  const [confirmTarget, setConfirmTarget] = React.useState<{ user: IUserListItem; action: TConfirmAction } | null>(null)

  const buildActions = (user: IUserListItem): ActionsDropdownAction[] => [
    { label: 'Ver', icon: Eye, onClick: () => void navigate(`/admin/users/${user.id}`) },
    { label: 'Editar', icon: Pencil, onClick: () => void navigate(`/admin/users/${user.id}/edit`) },
    { label: 'Restablecer contraseña', icon: KeyRound, onClick: () => resetPassword.mutate(user.id) },
    {
      label: 'Activar',
      icon: CheckCircle,
      disabled: user.status === EUserStatus.ACTIVE,
      onClick: () => activateUser.mutate(user.id),
    },
    {
      label: 'Bloquear',
      icon: Ban,
      variant: 'destructive',
      separatorBefore: true,
      disabled: user.status === EUserStatus.BLOCKED,
      onClick: () => setConfirmTarget({ user, action: 'block' }),
    },
    {
      label: 'Desactivar',
      icon: Power,
      variant: 'destructive',
      disabled: user.status === EUserStatus.INACTIVE,
      onClick: () => setConfirmTarget({ user, action: 'deactivate' }),
    },
  ]

  const columns = buildUsersColumns({ renderActions: (user) => <ActionsDropdown actions={buildActions(user)} /> })

  const isConfirmPending = confirmTarget?.action === 'block' ? blockUser.isPending : deactivateUser.isPending

  return (
    <div className="space-y-6">
      <PageHeader
        title="Usuarios"
        description="Administra las cuentas de acceso al ERP."
        actions={
          <Button leftIcon={<Pencil className="size-4" />} onClick={() => navigate('/admin/users/new')}>
            Nuevo usuario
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
            searchPlaceholder="Buscar por nombre, usuario o correo..."
            filters={
              <>
                <Combobox
                  options={roleOptions.map((role) => ({ value: role.id, label: role.name }))}
                  value={params.roleId}
                  onChange={(roleId) => setParams({ roleId })}
                  placeholder="Rol"
                  triggerClassName="w-44"
                />
                <DateRangePicker
                  value={{ from: params.createdFrom ? new Date(params.createdFrom) : null, to: params.createdTo ? new Date(params.createdTo) : null }}
                  onChange={(range) =>
                    setParams({
                      createdFrom: range.from ? range.from.toISOString() : null,
                      createdTo: range.to ? range.to.toISOString() : null,
                    })
                  }
                  placeholder="Fecha de creación"
                />
                <Select
                  value={params.status ?? ALL_VALUE}
                  onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as EUserStatus) })}
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                    {USER_STATUS_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            }
            onRowClick={(user) => navigate(`/admin/users/${user.id}`)}
            emptyState={{
              title: 'Aún no existen usuarios registrados.',
              description: 'Crea el primer usuario para dar acceso al ERP.',
              action: <Button onClick={() => navigate('/admin/users/new')}>Crear primer usuario</Button>,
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
            {(data?.data ?? []).map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </Content>

      <ConfirmDialog
        open={Boolean(confirmTarget)}
        onOpenChange={(open) => !open && setConfirmTarget(null)}
        title={
          confirmTarget?.action === 'block'
            ? `¿Bloquear a "${confirmTarget.user.fullName}"?`
            : `¿Desactivar a "${confirmTarget?.user.fullName}"?`
        }
        description={
          confirmTarget?.action === 'block'
            ? 'El usuario no podrá iniciar sesión hasta que sea desbloqueado.'
            : 'El usuario dejará de tener acceso al sistema. Podrás reactivarlo más adelante.'
        }
        confirmLabel={confirmTarget?.action === 'block' ? 'Bloquear' : 'Desactivar'}
        loading={isConfirmPending}
        onConfirm={() => {
          if (!confirmTarget) return
          const mutation = confirmTarget.action === 'block' ? blockUser : deactivateUser
          mutation.mutate(confirmTarget.user.id, { onSuccess: () => setConfirmTarget(null) })
        }}
      />
    </div>
  )
}
