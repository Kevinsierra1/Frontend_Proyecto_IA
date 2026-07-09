import * as React from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { ReturnDialog } from '@/modules/purchases/components'
import { useReturns, useSimpleListQueryParams } from '@/modules/purchases/hooks'
import { returnsColumns } from './returns-columns'

export function ReturnsPage() {
  const { params, setParams } = useSimpleListQueryParams()
  const { data, isLoading } = useReturns(params)
  const [dialogOpen, setDialogOpen] = React.useState(false)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Devoluciones"
        description="Registra devoluciones de mercancía a tus proveedores."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => setDialogOpen(true)}>
            Nueva devolución
          </Button>
        }
      />

      <Content>
        <DataTable
          columns={returnsColumns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por proveedor o documento..."
          emptyState={{
            title: 'Sin devoluciones registradas.',
            description: 'Las devoluciones a proveedores aparecerán aquí.',
            action: <Button onClick={() => setDialogOpen(true)}>Registrar primera devolución</Button>,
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

      <ReturnDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  )
}
