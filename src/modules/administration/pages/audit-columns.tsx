import type React from 'react'
import type { ColumnDef } from '@tanstack/react-table'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/shared/table/DataTable'
import { AUDIT_RESULT_LABEL, AUDIT_RESULT_VARIANT } from '@/modules/administration/constants/admin.constants'
import type { IAuditLogEntry } from '@/modules/administration/types/audit.types'

export interface AuditColumnsOptions {
  renderActions: (entry: IAuditLogEntry) => React.ReactNode
}

export function buildAuditColumns({ renderActions }: AuditColumnsOptions): ColumnDef<IAuditLogEntry>[] {
  return [
    {
      accessorKey: 'createdAt',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
      cell: ({ row }) => format(new Date(row.original.createdAt), "d MMM yyyy, HH:mm", { locale: es }),
    },
    {
      accessorKey: 'userName',
      header: ({ column }) => <DataTableColumnHeader column={column} title="Usuario" />,
    },
    {
      accessorKey: 'module',
      header: 'Módulo',
      enableSorting: false,
    },
    {
      accessorKey: 'action',
      header: 'Acción',
      enableSorting: false,
    },
    {
      accessorKey: 'result',
      header: 'Resultado',
      cell: ({ row }) => (
        <Badge variant={AUDIT_RESULT_VARIANT[row.original.result]}>{AUDIT_RESULT_LABEL[row.original.result]}</Badge>
      ),
      enableSorting: false,
    },
    {
      id: 'detail',
      header: '',
      cell: ({ row }) => renderActions(row.original),
      enableSorting: false,
      enableHiding: false,
      size: 48,
    },
  ]
}
