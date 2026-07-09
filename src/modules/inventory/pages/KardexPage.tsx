import * as React from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Content, PageHeader } from '@/shared/layout'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { DataTable } from '@/shared/table/DataTable'
import { MOVEMENT_TYPE_OPTIONS } from '@/modules/inventory/constants/inventory.constants'
import { useKardex, useMovementQueryParams, useProductOptions } from '@/modules/inventory/hooks'
import type { EMovementType } from '@/modules/inventory/types/inventory.types'
import { kardexColumns } from './kardex-columns'

const ALL_VALUE = 'all'

export function KardexPage() {
  const { params, setParams } = useMovementQueryParams()
  const { data, isLoading } = useKardex(params)

  const [productSearch, setProductSearch] = React.useState('')
  const { data: productOptions = [], isLoading: loadingProducts } = useProductOptions(productSearch)

  const dateRange = {
    from: params.dateFrom ? new Date(params.dateFrom) : null,
    to: params.dateTo ? new Date(params.dateTo) : null,
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kardex"
        description="Historial de movimientos de inventario con saldo acumulado."
      />

      <Content>
        <DataTable
          columns={kardexColumns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          searchPlaceholder="Buscar..."
          filters={
            <>
              <Combobox
                options={productOptions.map((option) => ({
                  value: option.id,
                  label: `${option.name} (${option.sku})`,
                }))}
                value={params.productId}
                onChange={(productId) => setParams({ productId })}
                onSearchChange={setProductSearch}
                loading={loadingProducts}
                placeholder="Producto"
                triggerClassName="w-52"
              />
              <Select
                value={params.type ?? ALL_VALUE}
                onValueChange={(value) =>
                  setParams({ type: value === ALL_VALUE ? null : (value as EMovementType) })
                }
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Tipo de movimiento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los movimientos</SelectItem>
                  {MOVEMENT_TYPE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <DateRangePicker
                value={dateRange}
                onChange={(range) =>
                  setParams({
                    dateFrom: range.from ? range.from.toISOString() : null,
                    dateTo: range.to ? range.to.toISOString() : null,
                  })
                }
                className="w-56"
              />
            </>
          }
          emptyState={{
            title: 'Sin movimientos registrados.',
            description: 'Ajusta los filtros o selecciona un rango de fechas distinto.',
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
