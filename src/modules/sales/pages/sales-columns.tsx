import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Store, Truck } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import {
  PAYMENT_METHOD_LABEL,
  SALE_ORIGIN_LABEL,
  SALE_ORIGIN_VARIANT,
  SALE_STATUS_LABEL,
  SALE_STATUS_VARIANT,
} from '@/modules/sales/constants/sale.constants'
import { EFulfillmentType, type ISaleListItem } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface SalesColumnsOptions {
  renderActions: (sale: ISaleListItem) => React.ReactNode
}

export function buildSalesColumns({ renderActions }: SalesColumnsOptions): ColumnDef<ISaleListItem>[] {
  return [
    {
      accessorKey: 'number',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Factura" />,
      cell: ({ row }) => (
        <Link
          to={`/sales/${row.original.id}`}
          className="font-medium text-foreground hover:underline"
          onClick={(event) => event.stopPropagation()}
        >
          {row.original.number}
        </Link>
      ),
    },
    {
      accessorKey: 'date',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
      cell: ({ row }) => format(new Date(row.original.date), 'd MMM yyyy, HH:mm', { locale: es }),
    },
    {
      accessorKey: 'customerName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Cliente" />,
    },
    {
      accessorKey: 'cashierName',
      header: 'Cajero',
      enableSorting: false,
    },
    {
      accessorKey: 'paymentMethod',
      header: 'Método',
      cell: ({ row }) => {
        // Without a real registered Payment, `paymentMethod` defaults to "cash" — misleading for
        // storefront/chatbot orders that already declared a preference. The chatbot's own confirm
        // flow never registers a real Payment (no payment-collection step), so it can reach
        // status "completed" while still only having a preference — `status` alone can't be used
        // as the signal here, only `hasRegisteredPayment`.
        const { hasRegisteredPayment, preferredPaymentMethod } = row.original
        if (!hasRegisteredPayment && preferredPaymentMethod) {
          return (
            <span className="text-muted-foreground">
              {preferredPaymentMethod} <span className="text-xs">(preferido)</span>
            </span>
          )
        }
        return PAYMENT_METHOD_LABEL[row.original.paymentMethod]
      },
      enableSorting: false,
    },
    {
      accessorKey: 'total',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Total" />,
      cell: ({ row }) => formatCurrencyCOP(row.original.total),
    },
    {
      accessorKey: 'status',
      header: 'Estado',
      cell: ({ row }) => (
        <Badge variant={SALE_STATUS_VARIANT[row.original.status]}>{SALE_STATUS_LABEL[row.original.status]}</Badge>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'saleOrigin',
      header: 'Origen',
      cell: ({ row }) => {
        const { saleOrigin } = row.original
        if (!saleOrigin) return <span className="text-muted-foreground">—</span>
        return (
          <Badge variant={SALE_ORIGIN_VARIANT[saleOrigin] ?? 'neutral'}>
            {SALE_ORIGIN_LABEL[saleOrigin] ?? saleOrigin}
          </Badge>
        )
      },
      enableSorting: false,
    },
    {
      accessorKey: 'fulfillmentType',
      header: 'Entrega',
      cell: ({ row }) =>
        row.original.fulfillmentType === EFulfillmentType.DELIVERY ? (
          <Badge variant="info" className="gap-1.5">
            <Truck className="size-3" />
            Domicilio
          </Badge>
        ) : (
          <Badge variant="neutral" className="gap-1.5">
            <Store className="size-3" />
            Tienda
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
