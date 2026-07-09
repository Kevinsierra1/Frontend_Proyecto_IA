import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { MOVEMENT_TYPE_LABEL } from '@/modules/inventory/constants/inventory.constants'
import type { IMovement } from '@/modules/inventory/types/inventory.types'

export const kardexColumns: ColumnDef<IMovement>[] = [
  {
    accessorKey: 'date',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
    cell: ({ row }) => format(new Date(row.original.date), "d MMM yyyy, HH:mm'h'", { locale: es }),
  },
  {
    accessorKey: 'documentLabel',
    header: 'Documento',
    cell: ({ row }) => row.original.documentLabel ?? <span className="text-muted-foreground">—</span>,
  },
  {
    accessorKey: 'type',
    header: 'Movimiento',
    cell: ({ row }) => <Badge variant="neutral">{MOVEMENT_TYPE_LABEL[row.original.type]}</Badge>,
  },
  {
    accessorKey: 'entryQty',
    header: 'Entrada',
    cell: ({ row }) =>
      row.original.entryQty > 0 ? (
        <span className="font-medium text-success">+{row.original.entryQty}</span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
  {
    accessorKey: 'exitQty',
    header: 'Salida',
    cell: ({ row }) =>
      row.original.exitQty > 0 ? (
        <span className="font-medium text-warning">-{row.original.exitQty}</span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
  {
    accessorKey: 'balance',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Saldo" />,
    cell: ({ row }) => <span className="font-semibold text-foreground">{row.original.balance}</span>,
  },
  {
    accessorKey: 'userName',
    header: 'Usuario',
  },
  {
    accessorKey: 'notes',
    header: 'Observaciones',
    cell: ({ row }) => row.original.notes ?? <span className="text-muted-foreground">—</span>,
    enableSorting: false,
  },
]
