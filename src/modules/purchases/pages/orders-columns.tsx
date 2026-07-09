import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { OrderStatus } from '@/modules/purchases/components'
import type { IPurchaseOrderListItem } from '@/modules/purchases/types/purchase.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface OrdersColumnsOptions {
  renderActions: (order: IPurchaseOrderListItem) => React.ReactNode
}

export function buildOrdersColumns({ renderActions }: OrdersColumnsOptions): ColumnDef<IPurchaseOrderListItem>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Número" />,
      cell: ({ row }) => (
        <Link
          to={`/purchases/orders/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.number}
        </Link>
      ),
    },
    {
      accessorKey: 'date',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
      cell: ({ row }) => format(new Date(row.original.date), 'd MMM yyyy', { locale: es }),
    },
    {
      accessorKey: 'supplierName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Proveedor" />,
    },
    {
      accessorKey: 'total',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.total),
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => <OrderStatus status={row.original.status} />,
    },
    {
      accessorKey: 'responsibleName',
      header: 'Responsable',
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
