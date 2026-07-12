import { ShoppingCart, Package, Users, Wallet } from 'lucide-react'

import { KpiCard } from '@/shared/components/data-display/KpiCard'
import { Content, PageHeader } from '@/shared/layout'
import { useAuthStore } from '@/shared/store/auth.store'
import { useCustomerSummary } from '@/modules/customers/hooks'
import { useInventorySummary } from '@/modules/inventory/hooks'
import { useSalesSummary } from '@/modules/sales/hooks'
import { formatCurrencyCOP } from '@/utils/currency'

export function DashboardPage() {
  const user = useAuthStore((state) => state.user)
  const { data: salesSummary, isLoading: loadingSales } = useSalesSummary()
  const { data: customerSummary, isLoading: loadingCustomers } = useCustomerSummary()
  const { data: inventorySummary, isLoading: loadingInventory } = useInventorySummary()

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hola, ${user?.fullName.split(' ')[0] ?? 'bienvenido'}`}
        description="Este es el resumen ejecutivo de tu operación."
      />

      <Content>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Ventas hoy"
            icon={<ShoppingCart className="size-4" />}
            loading={loadingSales}
            value={salesSummary ? formatCurrencyCOP(salesSummary.todayTotal) : undefined}
          />
          <KpiCard
            title="Ingresos del mes"
            icon={<Wallet className="size-4" />}
            loading={loadingSales}
            value={salesSummary ? formatCurrencyCOP(salesSummary.monthTotal) : undefined}
          />
          <KpiCard
            title="Clientes nuevos este mes"
            icon={<Users className="size-4" />}
            loading={loadingCustomers}
            value={customerSummary ? String(customerSummary.newThisMonth) : undefined}
          />
          <KpiCard
            title="Productos agotados"
            icon={<Package className="size-4" />}
            loading={loadingInventory}
            value={inventorySummary ? String(inventorySummary.outOfStockCount) : undefined}
          />
        </div>
      </Content>
    </div>
  )
}
