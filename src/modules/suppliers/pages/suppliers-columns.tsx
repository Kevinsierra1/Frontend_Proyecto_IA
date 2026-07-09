import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { SUPPLIER_STATUS_LABEL, SUPPLIER_STATUS_VARIANT } from '@/modules/suppliers/constants/supplier.constants'
import type { ISupplierListItem } from '@/modules/suppliers/types/supplier.types'

export interface SuppliersColumnsOptions {
  renderActions: (supplier: ISupplierListItem) => React.ReactNode
}

export function buildSuppliersColumns({ renderActions }: SuppliersColumnsOptions): ColumnDef<ISupplierListItem>[] {
  return [
    {
      accessorKey: 'nit',
      header: ({ column }) => <DataTableColumnHeader column={column} title="NIT" />,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => (
        <Link
          to={`/suppliers/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.name}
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
        <Badge variant={SUPPLIER_STATUS_VARIANT[row.original.status]}>
          {SUPPLIER_STATUS_LABEL[row.original.status]}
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
