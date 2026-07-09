import * as React from 'react'
import { useNavigate } from 'react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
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
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { ListSkeleton } from '@/shared/components/feedback/Skeletons'
import { MOVEMENT_TYPE_OPTIONS } from '@/modules/inventory/constants/inventory.constants'
import { MovementCard } from '@/modules/inventory/components'
import { useMovementQueryParams, useMovements, useProductOptions } from '@/modules/inventory/hooks'
import type { EMovementType } from '@/modules/inventory/types/inventory.types'

const ALL_VALUE = 'all'

export function MovementsPage() {
  const navigate = useNavigate()
  const { params, setParams } = useMovementQueryParams()
  const { data, isLoading } = useMovements(params)

  const [productSearch, setProductSearch] = React.useState('')
  const { data: productOptions = [], isLoading: loadingProducts } = useProductOptions(productSearch)

  const dateRange = {
    from: params.dateFrom ? new Date(params.dateFrom) : null,
    to: params.dateTo ? new Date(params.dateTo) : null,
  }

  const movements = data?.data ?? []
  const totalPages = data?.meta?.totalPages ?? 1

  return (
    <div className="space-y-6">
      <PageHeader
        title="Movimientos"
        description="Registro cronológico de todas las entradas y salidas de inventario."
      />

      <Content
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
        pagination={
          movements.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {data?.meta?.total ?? 0} movimiento(s) en total.
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  disabled={params.page <= 1}
                  onClick={() => setParams({ page: params.page - 1 })}
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  Página {params.page} de {Math.max(totalPages, 1)}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8"
                  disabled={params.page >= totalPages}
                  onClick={() => setParams({ page: params.page + 1 })}
                  aria-label="Página siguiente"
                >
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          )
        }
      >
        {isLoading ? (
          <ListSkeleton items={6} />
        ) : movements.length === 0 ? (
          <EmptyState title="Sin movimientos registrados." description="Ajusta los filtros para ver resultados." />
        ) : (
          <div className="space-y-2">
            {movements.map((movement) => (
              <MovementCard
                key={movement.id}
                movement={movement}
                onOpenDocument={(documentUrl) => void navigate(documentUrl)}
              />
            ))}
          </div>
        )}
      </Content>
    </div>
  )
}
