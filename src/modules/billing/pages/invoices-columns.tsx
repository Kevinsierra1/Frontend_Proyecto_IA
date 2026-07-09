import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { INVOICE_STATUS_LABEL, INVOICE_STATUS_VARIANT } from '@/modules/billing/constants/billing.constants'
import type { IInvoiceListItem } from '@/modules/billing/types/invoice.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface InvoicesColumnsOptions {
  renderActions: (invoice: IInvoiceListItem) => React.ReactNode
}

export function buildInvoicesColumns({ renderActions }: InvoicesColumnsOptions): ColumnDef<IInvoiceListItem>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Número" />,
      cell: ({ row }) => (
        <Link
          to={`/billing/invoices/${row.original.id}`}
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
      accessorKey: 'customerName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    },
    {
      accessorKey: 'saleNumber',
      header: 'Venta',
      enableSorting: false,
    },
    {
      accessorKey: 'total',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.total),
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={INVOICE_STATUS_VARIANT[row.original.status]}>
          {INVOICE_STATUS_LABEL[row.original.status]}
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
