import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { useLocations, useSimpleListQueryParams } from '@/modules/inventory/hooks'
import { locationsColumns } from './locations-columns'

export function LocationsPage() {
  const { params, setParams } = useSimpleListQueryParams()
  const { data, isLoading } = useLocations(params)

  return (
    <div className="space-y-6">
      <PageHeader title="Ubicaciones" description="Bodegas y zonas donde se almacena el inventario." />

      <Content>
        <DataTable
          columns={locationsColumns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar ubicación..."
          emptyState={{
            title: 'Sin ubicaciones registradas.',
            description: 'Las bodegas y zonas de almacenamiento aparecerán aquí.',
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
    </div>
  )
}
