import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { ROLE_STATUS_LABEL, ROLE_STATUS_VARIANT } from '@/modules/administration/constants/admin.constants'
import type { IRoleListItem } from '@/modules/administration/types/role.types'

export interface RolesColumnsOptions {
  renderActions: (role: IRoleListItem) => React.ReactNode
}

export function buildRolesColumns({ renderActions }: RolesColumnsOptions): ColumnDef<IRoleListItem>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Rol" />,
      cell: ({ row }) => (
        <Link
          to={`/admin/roles/${row.original.id}/edit`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: 'userCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Usuarios" />,
    },
    {
      accessorKey: 'permissionCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Permisos" />,
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={ROLE_STATUS_VARIANT[row.original.status]}>{ROLE_STATUS_LABEL[row.original.status]}</Badge>
      ),
      enableSorting: false,
    },
    {
      id: 'actions',
      header: '',
      cell: ({ row }) => renderActions(row.original),
      enableSorting: false,
      enableHiding: false,
      size: 48,
    },
  ]
}
