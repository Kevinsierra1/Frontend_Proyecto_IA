import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { PAYMENT_METHOD_TYPE_LABEL } from '@/modules/payments/constants/payments.constants'
import type { ICollectionListItem } from '@/modules/payments/types/collection.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function buildCollectionsColumns(): ColumnDef<ICollectionListItem>[] {
  return [
    {
      accessorKey: 'date',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
      cell: ({ row }) => format(new Date(row.original.date), "d MMM yyyy, HH:mm", { locale: es }),
    },
    {
      accessorKey: 'saleNumber',
      header: 'Venta',
      cell: ({ row }) => (
        <Link to={`/sales/${row.original.saleId}`} className="font-medium text-foreground hover:underline">
          {row.original.saleNumber}
        </Link>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'customerName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    },
    {
      accessorKey: 'cashierName',
      header: 'Cajero',
      enableSorting: false,
    },
    {
      accessorKey: 'method',
      header: 'Método',
      cell: ({ row }) => <Badge variant="neutral">{PAYMENT_METHOD_TYPE_LABEL[row.original.method]}</Badge>,
      enableSorting: false,
    },
    {
      accessorKey: 'reference',
      header: 'Referencia',
      cell: ({ row }) => row.original.reference ?? '—',
      enableSorting: false,
    },
    {
      accessorKey: 'amount',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Monto" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.amount),
    },
  ]
}
