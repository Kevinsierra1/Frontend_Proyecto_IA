import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import {
  ADJUSTMENT_REASON_OPTIONS,
} from '@/modules/inventory/schemas/adjustment.schema'
import { ADJUSTMENT_STATUS_LABEL } from '@/modules/inventory/constants/inventory.constants'
import { EAdjustmentStatus, EAdjustmentType, type IAdjustment } from '@/modules/inventory/types/inventory.types'

const REASON_LABEL = Object.fromEntries(ADJUSTMENT_REASON_OPTIONS.map((o) => [o.value, o.label]))

const STATUS_VARIANT: Record<EAdjustmentStatus, 'success' | 'warning' | 'danger'> = {
  [EAdjustmentStatus.APPROVED]: 'success',
  [EAdjustmentStatus.PENDING]: 'warning',
  [EAdjustmentStatus.REJECTED]: 'danger',
}

export const adjustmentsColumns: ColumnDef<IAdjustment>[] = [
  {
    accessorKey: 'date',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
    cell: ({ row }) => format(new Date(row.original.date), 'd MMM yyyy, HH:mm', { locale: es }),
  },
  {
    accessorKey: 'productName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Producto" />,
  },
  {
    accessorKey: 'quantity',
    header: 'Cantidad',
    cell: ({ row }) => (
      <span
        className={row.original.type === EAdjustmentType.INCREASE ? 'text-success' : 'text-warning'}
      >
        {row.original.type === EAdjustmentType.INCREASE ? '+' : '-'}
        {row.original.quantity}
      </span>
    ),
  },
  {
    accessorKey: 'reason',
    header: 'Motivo',
    cell: ({ row }) => REASON_LABEL[row.original.reason] ?? row.original.reason,
  },
  {
    accessorKey: 'userName',
    header: 'Usuario',
  },
  {
    accessorKey: 'status',
    header: 'Estado',
    cell: ({ row }) => (
      <Badge variant={STATUS_VARIANT[row.original.status]}>
        {ADJUSTMENT_STATUS_LABEL[row.original.status]}
      </Badge>
    ),
  },
  {
    accessorKey: 'notes',
    header: 'Detalle',
    enableSorting: false,
    cell: ({ row }) => row.original.notes ?? <span className="text-muted-foreground">—</span>,
  },
]
