import * as React from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { AdjustmentDialog } from '@/modules/inventory/components'
import { useAdjustments, useSimpleListQueryParams } from '@/modules/inventory/hooks'
import { adjustmentsColumns } from './adjustments-columns'

export function AdjustmentsPage() {
  const { params, setParams } = useSimpleListQueryParams()
  const { data, isLoading } = useAdjustments(params)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ajustes"
        description="Historial de ajustes manuales realizados sobre el inventario."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => setDialogOpen(true)}>
            Nuevo ajuste
          </Button>
        }
      />

      <Content>
        <DataTable
          columns={adjustmentsColumns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por producto o usuario..."
          emptyState={{
            title: 'Sin ajustes registrados.',
            description: 'Los ajustes de inventario que realices aparecerán aquí.',
            action: <Button onClick={() => setDialogOpen(true)}>Registrar primer ajuste</Button>,
          }}
          serverPagination={{
            pageIndex: params.page - 1,
            pageSize: params.pageSize,
            pageCount: data?.meta?.totalPages ?? 0,
            totalCount: data?.meta?.total ?? 0,
            onPageIndexChange: (pageIndex) => setParams({ page: pageIndex + 1 }),
            onPageSizeChange: (pageSize) => setParams({ pageSize, page: 1 }),
          }}
        />
      </Content>

      <AdjustmentDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  )
}
