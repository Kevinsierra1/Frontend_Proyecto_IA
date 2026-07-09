import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { NOTE_STATUS_LABEL, NOTE_STATUS_VARIANT } from '@/modules/billing/constants/billing.constants'
import type { INoteListItem } from '@/modules/billing/types/note.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface NotesColumnsOptions {
  basePath: string
  renderActions: (note: INoteListItem) => React.ReactNode
}

/** Shared column set for credit notes and debit notes — identical shape, only the detail route differs. */
export function buildNotesColumns({ basePath, renderActions }: NotesColumnsOptions): ColumnDef<INoteListItem>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Número" />,
      cell: ({ row }) => (
        <Link
          to={`${basePath}/${row.original.id}`}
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
      accessorKey: 'invoiceNumber',
      header: 'Factura',
      enableSorting: false,
    },
    {
      accessorKey: 'customerName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    },
    {
      accessorKey: 'reason',
      header: 'Motivo',
      enableSorting: false,
    },
    {
      accessorKey: 'amount',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Valor" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.amount),
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={NOTE_STATUS_VARIANT[row.original.status]}>{NOTE_STATUS_LABEL[row.original.status]}</Badge>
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
