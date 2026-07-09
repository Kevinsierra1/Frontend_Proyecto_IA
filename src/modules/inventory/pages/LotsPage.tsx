import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { useLots, useLotsQueryParams } from '@/modules/inventory/hooks'
import { ELotStatus, type ILot } from '@/modules/inventory/types/inventory.types'
import { lotsColumns } from './lots-columns'

export function LotsPage() {
  const { params, setParams } = useLotsQueryParams()
  const { data, isLoading } = useLots(params)

  return (
    <div className="space-y-6">
      <PageHeader title="Lotes" description="Controla la vigencia y cantidad de cada lote del inventario." />

      <Content>
        <DataTable
          columns={lotsColumns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por producto o lote..."
          filters={
            <Button
              variant={params.expiringOnly ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setParams({ expiringOnly: !params.expiringOnly })}
            >
              Próximos a vencer
            </Button>
          }
          getRowClassName={(lot: ILot) =>
            lot.status === ELotStatus.EXPIRED
              ? 'bg-destructive/5 hover:bg-destructive/10'
              : lot.status === ELotStatus.EXPIRING
                ? 'bg-warning/5 hover:bg-warning/10'
                : undefined
          }
          emptyState={{
            title: 'Sin lotes registrados.',
            description: 'Los lotes aparecerán aquí cuando registres productos con control de lotes.',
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
