import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { USER_STATUS_LABEL, USER_STATUS_VARIANT } from '@/modules/administration/constants/admin.constants'
import type { IUserListItem } from '@/modules/administration/types/user.types'

export interface UsersColumnsOptions {
  renderActions: (user: IUserListItem) => React.ReactNode
}

export function buildUsersColumns({ renderActions }: UsersColumnsOptions): ColumnDef<IUserListItem>[] {
  return [
    {
      accessorKey: 'username',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Usuario" />,
      cell: ({ row }) => (
        <Link
          to={`/admin/users/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.username}
        </Link>
      ),
    },
    {
      accessorKey: 'fullName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
    },
    {
      accessorKey: 'email',
      header: 'Correo',
      enableSorting: false,
    },
    {
      accessorKey: 'roleName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Rol" />,
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={USER_STATUS_VARIANT[row.original.status]}>{USER_STATUS_LABEL[row.original.status]}</Badge>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'lastLoginAt',
      header: 'Último acceso',
      cell: ({ row }) =>
        row.original.lastLoginAt ? format(new Date(row.original.lastLoginAt), 'd MMM yyyy, HH:mm', { locale: es }) : '—',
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
