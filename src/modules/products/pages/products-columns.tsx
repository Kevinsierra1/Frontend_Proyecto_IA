import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Package } from 'lucide-react'
import { Link } from 'react-router'

import { DataTableColumnHeader, createSelectionColumn } from '@/shared/table/DataTable'
import { ProductStatusBadge } from '@/modules/products/components/ProductStatusBadge'
import type { IProductListItem } from '@/modules/products/types/product.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { cn } from '@/lib/utils'

export interface ProductsColumnsOptions {
  renderActions: (product: IProductListItem) => React.ReactNode
}

export function buildProductsColumns({
  renderActions,
}: ProductsColumnsOptions): ColumnDef<IProductListItem>[] {
  return [
    createSelectionColumn<IProductListItem>(),
    {
      id: 'image',
      header: '',
      cell: ({ row }) =>
        row.original.mainImageUrl ? (
          <img
            src={row.original.mainImageUrl}
            alt={row.original.name}
            className="size-9 rounded-sm border object-cover"
          />
        ) : (
          <div className="flex size-9 items-center justify-center rounded-sm bg-muted text-muted-foreground">
            <Package className="size-4" />
          </div>
        ),
      enableSorting: false,
      enableHiding: false,
      size: 48,
    },
    {
      accessorKey: 'sku',
      header: ({ column }) => <DataTableColumnHeader column={column} title="SKU" />,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Nombre" />,
      cell: ({ row }) => (
        <Link
          to={`/catalog/products/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: 'categoryName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Categoría" />,
    },
    {
      accessorKey: 'brandName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Marca" />,
    },
    {
      accessorKey: 'presentationName',
      header: 'Presentación',
      enableSorting: false,
    },
    {
      accessorKey: 'purchasePrice',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Precio Compra" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.purchasePrice),
    },
    {
      accessorKey: 'salePrice',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Precio Venta" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.salePrice),
    },
    {
      accessorKey: 'currentStock',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Existencias" />,
      cell: ({ row }) => {
        const isCritical = row.original.currentStock <= row.original.minStock
        return (
          <span className={cn(isCritical && 'font-medium text-warning')}>
            {row.original.currentStock}
          </span>
        )
      },
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      enableSorting: false,
      cell: ({ row }) => <ProductStatusBadge status={row.original.status} />,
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
