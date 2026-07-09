import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { PAYMENT_METHOD_TYPE_OPTIONS } from '@/modules/payments/constants/payments.constants'
import { useCollectionQueryParams, useCollections } from '@/modules/payments/hooks'
import type { EPaymentMethodType } from '@/modules/payments/types/payment-method.types'
import { buildCollectionsColumns } from './collections-columns'

const ALL_VALUE = 'all'

export function CollectionsPage() {
  const { params, setParams } = useCollectionQueryParams()
  const { data, isLoading } = useCollections(params)

  const columns = buildCollectionsColumns()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recaudos"
        description="Historial de pagos cobrados en todas las ventas, útil para conciliación de caja."
      />

      <Content>
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por venta o cliente..."
          filters={
            <>
              <DateRangePicker
                value={{ from: params.dateFrom ? new Date(params.dateFrom) : null, to: params.dateTo ? new Date(params.dateTo) : null }}
                onChange={(range) =>
                  setParams({
                    dateFrom: range.from ? range.from.toISOString() : null,
                    dateTo: range.to ? range.to.toISOString() : null,
                  })
                }
                placeholder="Rango de fechas"
              />
              <Select
                value={params.method ?? ALL_VALUE}
                onValueChange={(value) => setParams({ method: value === ALL_VALUE ? null : (value as EPaymentMethodType) })}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Método de pago" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los métodos</SelectItem>
                  {PAYMENT_METHOD_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          }
          emptyState={{
            title: 'Aún no se han registrado recaudos.',
            description: 'Los pagos cobrados en el POS aparecerán aquí.',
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
