import type { ColumnDef } from '@tanstack/react-table'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import type { ICategory } from '@/modules/categories/types/category.types'

export function buildCategoriesColumns(): ColumnDef<ICategory>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
    },
    {
      accessorKey: 'description',
      header: 'Descripción',
      cell: ({ row }) => row.original.description ?? '—',
      enableSorting: false,
    },
  ]
}
