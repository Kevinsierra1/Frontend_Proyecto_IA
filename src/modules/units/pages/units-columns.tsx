import type { ColumnDef } from '@tanstack/react-table'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import type { IUnit } from '@/modules/units/types/unit.types'

export function buildUnitsColumns(): ColumnDef<IUnit>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
    },
  ]
}
