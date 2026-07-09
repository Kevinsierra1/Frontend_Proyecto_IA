import * as React from 'react'
import { useNavigate } from 'react-router'
import { AlertTriangle, Boxes, Clock, PackageX, TrendingDown, TrendingUp } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChartCard } from '@/shared/charts/ChartCard'
import { StatCard } from '@/shared/components/data-display/StatCard'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { AdjustmentDialog } from '@/modules/inventory/components/AdjustmentDialog'
import { WarehouseSelector } from '@/modules/inventory/components/WarehouseSelector'
import { STOCK_STATUS_OPTIONS } from '@/modules/inventory/constants/inventory.constants'
import {
  useInventorySummary,
  useMovementChart,
  useStock,
  useStockQueryParams,
} from '@/modules/inventory/hooks'
import type { EStockStatus, IStockItem } from '@/modules/inventory/types/inventory.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { buildStockColumns } from './stock-columns'

const ALL_VALUE = 'all'

export function StockPage() {
  const navigate = useNavigate()
  const { params, setParams } = useStockQueryParams()
  const { data, isLoading } = useStock(params)
  const { data: summary, isLoading: loadingSummary } = useInventorySummary()
  const { data: chartData = [] } = useMovementChart()

  const [adjustmentTarget, setAdjustmentTarget] = React.useState<string | undefined>(undefined)
  const [adjustmentOpen, setAdjustmentOpen] = React.useState(false)

  const buildActions = (item: IStockItem): ActionsDropdownAction[] => [
    {
      label: 'Ver Kardex',
      icon: Clock,
      onClick: () => void navigate(`/inventory/kardex?productId=${item.productId}`),
    },
    {
      label: 'Ajustar inventario',
      icon: Boxes,
      onClick: () => {
        setAdjustmentTarget(item.productId)
        setAdjustmentOpen(true)
      },
    },
  ]

  const columns = buildStockColumns({
    renderActions: (item) => <ActionsDropdown actions={buildActions(item)} />,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Existencias"
        description="Consulta en tiempo real el stock disponible de tu catálogo."
        actions={
          <Button
            onClick={() => {
              setAdjustmentTarget(undefined)
              setAdjustmentOpen(true)
            }}
          >
            Nuevo ajuste
          </Button>
        }
      />

      <Content>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Valor del inventario"
            value={summary ? formatCurrencyCOP(summary.totalValue) : ''}
            icon={Boxes}
            loading={loadingSummary}
          />
          <StatCard
            label="Sin stock"
            value={summary ? String(summary.outOfStockCount) : ''}
            icon={PackageX}
            loading={loadingSummary}
          />
          <StatCard
            label="Stock crítico"
            value={summary ? String(summary.criticalStockCount) : ''}
            icon={AlertTriangle}
            loading={loadingSummary}
          />
          <StatCard
            label="Por vencer"
            value={summary ? String(summary.expiringCount) : ''}
            icon={Clock}
            loading={loadingSummary}
          />
          <StatCard
            label="Entradas hoy"
            value={summary ? String(summary.todayEntries) : ''}
            icon={TrendingUp}
            loading={loadingSummary}
          />
          <StatCard
            label="Salidas hoy"
            value={summary ? String(summary.todaySales) : ''}
            icon={TrendingDown}
            loading={loadingSummary}
          />
        </div>

        <ChartCard title="Movimientos" description="Entradas y salidas de los últimos 30 días" height={280}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="entries" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-warning)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--color-warning)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis
                dataKey="date"
                tickFormatter={(value: string) => format(new Date(value), 'd MMM', { locale: es })}
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} />
              <Tooltip
                labelFormatter={(value) => format(new Date(String(value)), 'd MMM yyyy', { locale: es })}
                contentStyle={{
                  borderRadius: 12,
                  borderColor: 'var(--color-border)',
                  fontSize: 13,
                }}
              />
              <Area type="monotone" dataKey="entries" name="Entradas" stroke="var(--color-success)" fill="url(#entries)" strokeWidth={2} />
              <Area type="monotone" dataKey="exits" name="Salidas" stroke="var(--color-warning)" fill="url(#exits)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <DataTable
          columns={columns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por producto, SKU o lote..."
          filters={
            <>
              <Select
                value={params.status ?? ALL_VALUE}
                onValueChange={(value) =>
                  setParams({ status: value === ALL_VALUE ? null : (value as EStockStatus) })
                }
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                  {STOCK_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <WarehouseSelector
                value={params.locationId}
                onChange={(locationId) => setParams({ locationId })}
                className="w-44"
              />
              <Button
                variant={params.expiringSoon ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setParams({ expiringSoon: !params.expiringSoon })}
              >
                Por vencer
              </Button>
            </>
          }
          emptyState={{
            title: 'Sin existencias registradas.',
            description: 'Los productos aparecerán aquí una vez tengan movimientos de inventario.',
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

      <AdjustmentDialog open={adjustmentOpen} onOpenChange={setAdjustmentOpen} initialProductId={adjustmentTarget} />
    </div>
  )
}
