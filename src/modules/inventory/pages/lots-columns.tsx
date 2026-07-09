import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { LotBadge } from '@/modules/inventory/components/LotBadge'
import { ELotStatus, type ILot } from '@/modules/inventory/types/inventory.types'
import { cn } from '@/lib/utils'

export const lotsColumns: ColumnDef<ILot>[] = [
  {
    accessorKey: 'code',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Lote" />,
    cell: ({ row }) => (
      <LotBadge
        code={row.original.code}
        status={row.original.status}
        daysRemaining={row.original.daysRemaining}
      />
    ),
  },
  {
    accessorKey: 'productName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Producto" />,
  },
  {
    accessorKey: 'quantity',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cantidad" />,
  },
  {
    accessorKey: 'entryDate',
    header: 'Fecha de ingreso',
    cell: ({ row }) => format(new Date(row.original.entryDate), 'd MMM yyyy', { locale: es }),
  },
  {
    accessorKey: 'expirationDate',
    header: 'Fecha de vencimiento',
    cell: ({ row }) =>
      row.original.expirationDate ? (
        format(new Date(row.original.expirationDate), 'd MMM yyyy', { locale: es })
      ) : (
        <span className="text-muted-foreground">Sin vencimiento</span>
      ),
  },
  {
    accessorKey: 'daysRemaining',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Días restantes" />,
    cell: ({ row }) => {
      const days = row.original.daysRemaining
      if (days === null) return <span className="text-muted-foreground">—</span>
      return (
        <span
          className={cn(
            'font-medium',
            row.original.status === ELotStatus.EXPIRED
              ? 'text-destructive'
              : row.original.status === ELotStatus.EXPIRING
                ? 'text-warning'
                : 'text-foreground',
          )}
        >
          {days} día(s)
        </span>
      )
    },
  },
  {
    accessorKey: 'locationName',
    header: 'Ubicación',
    enableSorting: false,
  },
]
