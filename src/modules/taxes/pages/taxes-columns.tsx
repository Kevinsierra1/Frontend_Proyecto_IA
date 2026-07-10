import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { TAX_TYPE_LABEL } from '@/modules/taxes/constants/tax.constants'
import type { ITax } from '@/modules/taxes/types/tax.types'

export interface TaxesColumnsOptions {
  renderActions: (tax: ITax) => React.ReactNode
}

export function buildTaxesColumns({ renderActions }: TaxesColumnsOptions): ColumnDef<ITax>[] {
  return [
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => <span className="font-medium text-foreground">{row.original.name}</span>,
    },
    {
      accessorKey: 'taxType',
      header: 'Tipo',
      cell: ({ row }) => TAX_TYPE_LABEL[row.original.taxType],
      enableSorting: false,
    },
    {
      accessorKey: 'rate',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Tasa" />,
      cell: ({ row }) => `${row.original.rate}%`,
    },
    {
      accessorKey: 'isActive',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={row.original.isActive ? 'success' : 'neutral'}>
          {row.original.isActive ? 'Activo' : 'Inactivo'}
        </Badge>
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
