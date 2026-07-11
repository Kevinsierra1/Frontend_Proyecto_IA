import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { Package } from 'lucide-react'
import { Link } from 'react-router'

import { DataTableColumnHeader, createSelectionColumn } from '@/shared/table/DataTable'
import { ProductStatusBadge } from '@/modules/products/components/ProductStatusBadge'
import type { IProductListItem } from '@/modules/products/types/product.types'
import { formatCurrencyCOP } from '@/utils/currency'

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
      cell: () => (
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
      accessorKey: 'price',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Precio" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.price),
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
