import type { ColumnDef } from '@tanstack/react-table'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import type { IBrand } from '@/modules/brands/types/brand.types'

export function buildBrandsColumns(): ColumnDef<IBrand>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
    },
    {
      accessorKey: 'country',
      header: ({ column }) => <DataTableColumnHeader column={column} title="País" />,
      cell: ({ row }) => row.original.country ?? '—',
    },
    {
      accessorKey: 'description',
      header: 'Descripción',
      cell: ({ row }) => row.original.description ?? '—',
      enableSorting: false,
    },
  ]
}
