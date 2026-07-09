import type { ColumnDef } from '@tanstack/react-table'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import type { ILocation } from '@/modules/inventory/types/inventory.types'

export const locationsColumns: ColumnDef<ILocation>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
  },
  {
    accessorKey: 'type',
    header: 'Tipo',
  },
  {
    accessorKey: 'address',
    header: 'Dirección',
    enableSorting: false,
    cell: ({ row }) => row.original.address ?? <span className="text-muted-foreground">—</span>,
  },
  {
    accessorKey: 'productsCount',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Productos" />,
  },
  {
    accessorKey: 'status',
    header: 'Estado',
    cell: ({ row }) => (
      <Badge variant={row.original.status === 'active' ? 'success' : 'neutral'}>
        {row.original.status === 'active' ? 'Activa' : 'Inactiva'}
      </Badge>
    ),
  },
]
