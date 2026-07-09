import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { CUSTOMER_STATUS_LABEL, CUSTOMER_STATUS_VARIANT } from '@/modules/customers/constants/customer.constants'
import type { ICustomerListItem } from '@/modules/customers/types/customer.types'

export interface CustomersColumnsOptions {
  renderActions: (customer: ICustomerListItem) => React.ReactNode
}

export function buildCustomersColumns({ renderActions }: CustomersColumnsOptions): ColumnDef<ICustomerListItem>[] {
  return [
    {
      accessorKey: 'document',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Documento" />,
    },
    {
      accessorKey: 'fullName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => (
        <Link
          to={`/customers/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.fullName}
        </Link>
      ),
    },
    {
      accessorKey: 'phone',
      header: 'Teléfono',
      cell: ({ row }) => row.original.phone ?? '—',
      enableSorting: false,
    },
    {
      accessorKey: 'city',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Ciudad" />,
      cell: ({ row }) => row.original.city ?? '—',
    },
    {
      accessorKey: 'purchaseCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Compras" />,
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={CUSTOMER_STATUS_VARIANT[row.original.status]}>
          {CUSTOMER_STATUS_LABEL[row.original.status]}
        </Badge>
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
