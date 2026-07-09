import * as React from 'react'

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Content, PageHeader } from '@/shared/layout'
import { PermissionMatrix } from '@/modules/administration/components'
import { useRole, useRoleOptions, useUpdateRole } from '@/modules/administration/hooks'
import type { TPermissionsMap } from '@/modules/administration/types/role.types'

export function PermissionsPage() {
  const { data: roleOptions = [] } = useRoleOptions()
  const [roleId, setRoleId] = React.useState<string | null>(null)
  const selectedRoleId = roleId ?? roleOptions[0]?.id

  const { data: role } = useRole(selectedRoleId)
  const updateRole = useUpdateRole(selectedRoleId ?? '', { redirectOnSuccess: false })

  const [permissions, setPermissions] = React.useState<TPermissionsMap | null>(null)

  React.useEffect(() => {
    setPermissions(role?.permissions ?? null)
  }, [role])

  return (
    <div className="space-y-6">
      <PageHeader title="Permisos" description="Consulta y ajusta la matriz de permisos de cada rol." />

      <Content>
        <div className="flex flex-wrap items-center gap-3 rounded-card border bg-card p-4">
          <Select value={selectedRoleId ?? ''} onValueChange={setRoleId}>
            <SelectTrigger className="w-56">
              <SelectValue placeholder="Selecciona un rol" />
            </SelectTrigger>
            <SelectContent>
              {roleOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {role && permissions && (
            <Button
              className="ml-auto"
              loading={updateRole.isPending}
              onClick={() =>
                updateRole.mutate({
                  name: role.name,
                  description: role.description,
                  status: role.status,
                  permissions,
                })
              }
            >
              Guardar cambios
            </Button>
          )}
        </div>

        {role && permissions ? (
          <PermissionMatrix permissions={permissions} onChange={setPermissions} />
        ) : (
          <EmptyState title="Selecciona un rol para ver sus permisos." />
        )}
      </Content>
    </div>
  )
}
