import * as React from 'react'
import { useNavigate } from 'react-router'
import { Banknote, Eye, Receipt, ShoppingBag, Users, XCircle } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChartCard } from '@/shared/charts/ChartCard'
import { ConfirmDialog } from '@/shared/dialogs'
import { StatCard } from '@/shared/components/data-display/StatCard'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { DataTable } from '@/shared/table/DataTable'
import { useCustomerOptions } from '@/modules/sales/hooks'
import { PAYMENT_METHOD_OPTIONS, SALE_STATUS_OPTIONS } from '@/modules/sales/constants/sale.constants'
import {
  useSaleQueryParams,
  useSales,
  useSalesHourlyChart,
  useSalesSummary,
  useVoidSale,
} from '@/modules/sales/hooks'
import { ESaleStatus, type EPaymentMethod, type ISaleListItem } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { buildSalesColumns } from './sales-columns'

const ALL_VALUE = 'all'

export function SalesListPage() {
  const navigate = useNavigate()
  const { params, setParams } = useSaleQueryParams()
  const { data, isLoading } = useSales(params)
  const { data: summary, isLoading: loadingSummary } = useSalesSummary()
  const { data: chartData = [] } = useSalesHourlyChart()

  const [customerSearch, setCustomerSearch] = React.useState('')
  const { data: customerOptions = [], isLoading: loadingCustomers } = useCustomerOptions(customerSearch)

  const voidSale = useVoidSale()
  const [saleToVoid, setSaleToVoid] = React.useState<ISaleListItem | null>(null)

  const buildActions = (sale: ISaleListItem): ActionsDropdownAction[] => [
    { label: 'Ver detalle', icon: Eye, onClick: () => void navigate(`/sales/${sale.id}`) },
    {
      label: 'Anular',
      icon: XCircle,
      variant: 'destructive',
      separatorBefore: true,
      disabled: sale.status !== ESaleStatus.COMPLETED,
      onClick: () => setSaleToVoid(sale),
    },
  ]

  const columns = buildSalesColumns({ renderActions: (sale) => <ActionsDropdown actions={buildActions(sale)} /> })

  return (
    <div className="space-y-6">
      <PageHeader title="Ventas" description="Historial de ventas registradas en el punto de venta." />

      <Content>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <StatCard
            label="Ventas de hoy"
            value={summary ? formatCurrencyCOP(summary.todayTotal) : ''}
            icon={Banknote}
            loading={loadingSummary}
          />
          <StatCard
            label="Ventas del mes"
            value={summary ? formatCurrencyCOP(summary.monthTotal) : ''}
            icon={Banknote}
            loading={loadingSummary}
          />
          <StatCard
            label="Ticket promedio"
            value={summary ? formatCurrencyCOP(summary.averageTicket) : ''}
            icon={Receipt}
            loading={loadingSummary}
          />
          <StatCard
            label="Transacciones"
            value={summary ? String(summary.transactionCount) : ''}
            icon={ShoppingBag}
            loading={loadingSummary}
          />
          <StatCard
            label="Productos vendidos"
            value={summary ? String(summary.productsSold) : ''}
            icon={ShoppingBag}
            loading={loadingSummary}
          />
          <StatCard
            label="Clientes atendidos"
            value={summary ? String(summary.customersServed) : ''}
            icon={Users}
            loading={loadingSummary}
          />
        </div>

        <ChartCard title="Ventas por hora" description="Total vendido a lo largo del día" height={260}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
              <XAxis dataKey="hour" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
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
          searchPlaceholder="Buscar por número de factura..."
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
              <Combobox
                options={customerOptions.map((option) => ({ value: option.id, label: option.name }))}
                value={params.customerId}
                onChange={(customerId) => setParams({ customerId })}
                onSearchChange={setCustomerSearch}
                loading={loadingCustomers}
                placeholder="Cliente"
                triggerClassName="w-48"
              />
              <Select
                value={params.paymentMethod ?? ALL_VALUE}
                onValueChange={(value) =>
                  setParams({ paymentMethod: value === ALL_VALUE ? null : (value as EPaymentMethod) })
                }
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Método de pago" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los métodos</SelectItem>
                  {PAYMENT_METHOD_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={params.status ?? ALL_VALUE}
                onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as ESaleStatus) })}
              >
                <SelectTrigger className="w-44">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
                  {SALE_STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </>
          }
          onRowClick={(sale) => navigate(`/sales/${sale.id}`)}
          emptyState={{
            title: 'Aún no se han registrado ventas.',
            description: 'Las ventas confirmadas en el POS aparecerán aquí.',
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
        open={Boolean(saleToVoid)}
        onOpenChange={(open) => !open && setSaleToVoid(null)}
        title={`¿Anular la venta "${saleToVoid?.number}"?`}
        description="Esta acción revertirá el movimiento de inventario asociado y no se puede deshacer."
        confirmLabel="Anular venta"
        loading={voidSale.isPending}
        onConfirm={() => {
          if (!saleToVoid) return
          voidSale.mutate(saleToVoid.id, { onSuccess: () => setSaleToVoid(null) })
        }}
      />
    </div>
  )
}
