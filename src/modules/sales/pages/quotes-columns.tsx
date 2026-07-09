import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { QUOTE_STATUS_LABEL, QUOTE_STATUS_VARIANT } from '@/modules/sales/constants/sale.constants'
import type { IQuoteListItem } from '@/modules/sales/types/quote.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface QuotesColumnsOptions {
  renderActions: (quote: IQuoteListItem) => React.ReactNode
}

export function buildQuotesColumns({ renderActions }: QuotesColumnsOptions): ColumnDef<IQuoteListItem>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Número" />,
      cell: ({ row }) => (
        <Link
          to={`/sales/quotes/${row.original.id}`}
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
      accessorKey: 'validUntil',
      header: 'Válida hasta',
      cell: ({ row }) => format(new Date(row.original.validUntil), 'd MMM yyyy', { locale: es }),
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
        <Badge variant={QUOTE_STATUS_VARIANT[row.original.status]}>{QUOTE_STATUS_LABEL[row.original.status]}</Badge>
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
