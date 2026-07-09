import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Package } from 'lucide-react'

import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { StockIndicator } from '@/modules/inventory/components/StockIndicator'
import type { IStockItem } from '@/modules/inventory/types/inventory.types'

export interface StockColumnsOptions {
  renderActions: (item: IStockItem) => React.ReactNode
}

export function buildStockColumns({ renderActions }: StockColumnsOptions): ColumnDef<IStockItem>[] {
  return [
    {
      id: 'product',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Producto" />,
      accessorKey: 'productName',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          {row.original.productImageUrl ? (
            <img
              src={row.original.productImageUrl}
              alt={row.original.productName}
              className="size-8 rounded-sm border object-cover"
            />
          ) : (
            <div className="flex size-8 items-center justify-center rounded-sm bg-muted text-muted-foreground">
              <Package className="size-3.5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate font-medium text-foreground">{row.original.productName}</p>
            <p className="text-xs text-muted-foreground">{row.original.sku}</p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: 'lotCode',
      header: 'Lote',
      cell: ({ row }) => row.original.lotCode ?? <span className="text-muted-foreground">—</span>,
    },
    {
      accessorKey: 'currentStock',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Stock" />,
      cell: ({ row }) => (
        <StockIndicator status={row.original.status} currentStock={row.original.currentStock} />
      ),
    },
    {
      accessorKey: 'availableStock',
      header: 'Disponible',
      enableSorting: false,
    },
    {
      accessorKey: 'reservedStock',
      header: 'Reservado',
      enableSorting: false,
    },
    {
      accessorKey: 'locationName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Ubicación" />,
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
