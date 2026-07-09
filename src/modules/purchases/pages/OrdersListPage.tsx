import * as React from 'react'
import { useNavigate } from 'react-router'
import {
  Boxes,
  Clock,
  DollarSign,
  Download,
  Eye,
  Pencil,
  Plus,
  ShoppingBag,
  Truck,
  Users,
  XCircle,
} from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ChartCard } from '@/shared/charts/ChartCard'
import { ConfirmDialog } from '@/shared/dialogs'
import { StatCard } from '@/shared/components/data-display/StatCard'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { Combobox } from '@/shared/inputs/Combobox'
import { DataTable } from '@/shared/table/DataTable'
import { PURCHASE_ORDER_STATUS_OPTIONS } from '@/modules/purchases/constants/purchase.constants'
import {
  useApproveOrder,
  useCancelOrder,
  useOrderQueryParams,
  useOrders,
  usePurchaseMonthlyChart,
  usePurchaseSummary,
  useSupplierOptions,
} from '@/modules/purchases/hooks'
import {
  EPurchaseOrderStatus,
  type IPurchaseOrderListItem,
} from '@/modules/purchases/types/purchase.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { buildOrdersColumns } from './orders-columns'

const ALL_VALUE = 'all'

export function OrdersListPage() {
  const navigate = useNavigate()
  const { params, setParams } = useOrderQueryParams()
  const { data, isLoading } = useOrders(params)
  const { data: summary, isLoading: loadingSummary } = usePurchaseSummary()
  const { data: chartData = [] } = usePurchaseMonthlyChart()

  const [supplierSearch, setSupplierSearch] = React.useState('')
  const { data: supplierOptions = [], isLoading: loadingSuppliers } = useSupplierOptions(supplierSearch)

  const approveOrder = useApproveOrder()
  const cancelOrder = useCancelOrder()
  const [orderToCancel, setOrderToCancel] = React.useState<IPurchaseOrderListItem | null>(null)

  const buildActions = (order: IPurchaseOrderListItem): ActionsDropdownAction[] => [
    { label: 'Ver detalle', icon: Eye, onClick: () => void navigate(`/purchases/orders/${order.id}`) },
    {
      label: 'Editar',
      icon: Pencil,
      disabled: order.status !== EPurchaseOrderStatus.DRAFT,
      onClick: () => void navigate(`/purchases/orders/${order.id}/edit`),
    },
    {
      label: 'Aprobar',
      icon: Boxes,
      disabled: order.status !== EPurchaseOrderStatus.PENDING,
      onClick: () => approveOrder.mutate(order.id),
    },
    {
      label: 'Cancelar',
      icon: XCircle,
      variant: 'destructive',
      separatorBefore: true,
      disabled: (
        [EPurchaseOrderStatus.RECEIVED, EPurchaseOrderStatus.CANCELLED] as EPurchaseOrderStatus[]
      ).includes(order.status),
      onClick: () => setOrderToCancel(order),
    },
  ]

  const columns = buildOrdersColumns({
    renderActions: (order) => <ActionsDropdown actions={buildActions(order)} />,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Órdenes de Compra"
        description="Gestiona el ciclo completo de abastecimiento de tu licorera."
        actions={
          <>
            <Button variant="outline" leftIcon={<Download className="size-4" />}>
              Exportar
            </Button>
            <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/purchases/orders/new')}>
              Nueva Orden
            </Button>
          </>
        }
      />

      <Content>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Compras del mes"
            value={summary ? formatCurrencyCOP(summary.monthlyTotal) : ''}
            icon={DollarSign}
            loading={loadingSummary}
          />
          <StatCard
            label="Órdenes pendientes"
            value={summary ? String(summary.pendingOrders) : ''}
            icon={ShoppingBag}
            loading={loadingSummary}
          />
          <StatCard
            label="Recepciones pendientes"
            value={summary ? String(summary.pendingReceptions) : ''}
            icon={Truck}
            loading={loadingSummary}
          />
          <StatCard
            label="Proveedores activos"
            value={summary ? String(summary.activeSuppliers) : ''}
            icon={Users}
            loading={loadingSummary}
          />
          <StatCard
            label="Costo promedio"
            value={summary ? formatCurrencyCOP(summary.averageCost) : ''}
            icon={DollarSign}
            loading={loadingSummary}
          />
          <StatCard
            label="Productos por recibir"
            value={summary ? String(summary.pendingProducts) : ''}
            icon={Clock}
            loading={loadingSummary}
          />
        </div>

        <ChartCard title="Compras por mes" description="Total comprado en los últimos meses" height={260}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={32} />
              <Tooltip
                formatter={(value) => formatCurrencyCOP(Number(value ?? 0))}
                contentStyle={{ borderRadius: 12, borderColor: 'var(--color-border)', fontSize: 13 }}
              />
              <Bar dataKey="total" name="Total" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <DataTable
          columns={columns}
          data={data?.data ?? []}
          isLoading={isLoading}
          manualFiltering
          initialSearchValue={params.search}
          onSearchChange={(search) => setParams({ search })}
          searchPlaceholder="Buscar por número o proveedor..."
          filters={
            <>
              <Combobox
                options={supplierOptions.map((option) => ({ value: option.id, label: option.name }))}
                value={params.supplierId}
                onChange={(supplierId) => setParams({ supplierId })}
                onSearchChange={setSupplierSearch}
                loading={loadingSuppliers}
                placeholder="Proveedor"
                triggerClassName="w-48"
              />
              <Select
                value={params.status ?? ALL_VALUE}
                onValueChange={(value) =>
                  setParams({ status: value === ALL_VALUE ? null : (value as EPurchaseOrderStatus) })
                }
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                  {PURCHASE_ORDER_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          }
          onRowClick={(order) => navigate(`/purchases/orders/${order.id}`)}
          emptyState={{
            title: 'Aún no existen órdenes de compra.',
            description: 'Crea la primera orden para comenzar a abastecer tu inventario.',
            action: <Button onClick={() => navigate('/purchases/orders/new')}>Crear primera orden</Button>,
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

      <ConfirmDialog
        open={Boolean(orderToCancel)}
        onOpenChange={(open) => !open && setOrderToCancel(null)}
        title={`¿Cancelar la orden "${orderToCancel?.number}"?`}
        description="Esta acción no se puede deshacer. La orden quedará marcada como cancelada."
        confirmLabel="Cancelar orden"
        loading={cancelOrder.isPending}
        onConfirm={() => {
          if (!orderToCancel) return
          cancelOrder.mutate(orderToCancel.id, { onSuccess: () => setOrderToCancel(null) })
        }}
      />
    </div>
  )
}
