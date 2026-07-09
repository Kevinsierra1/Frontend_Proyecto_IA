import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { RETURN_REASON_OPTIONS } from '@/modules/purchases/schemas/return.schema'
import { RETURN_STATUS_LABEL, RETURN_STATUS_VARIANT } from '@/modules/purchases/constants/purchase.constants'
import type { IReturn } from '@/modules/purchases/types/purchase.types'

const REASON_LABEL = Object.fromEntries(RETURN_REASON_OPTIONS.map((option) => [option.value, option.label]))

export const returnsColumns: ColumnDef<IReturn>[] = [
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
    accessorKey: 'orderNumber',
    header: 'Documento',
  },
  {
    accessorKey: 'productName',
    header: 'Producto',
    enableSorting: false,
  },
  {
    accessorKey: 'quantity',
    header: 'Cantidad',
  },
  {
    accessorKey: 'reason',
    header: 'Motivo',
    cell: ({ row }) => REASON_LABEL[row.original.reason] ?? row.original.reason,
  },
  {
    accessorKey: 'status',
    header: 'Estado',
    cell: ({ row }) => (
      <Badge variant={RETURN_STATUS_VARIANT[row.original.status]}>
        {RETURN_STATUS_LABEL[row.original.status]}
      </Badge>
    ),
  },
]
