import { ShoppingCart, Package, Users, Wallet } from 'lucide-react'

import { KpiCard } from '@/shared/components/data-display/KpiCard'
import { Content, PageHeader } from '@/shared/layout'
import { useAuthStore } from '@/shared/store/auth.store'

export function DashboardPage() {
  const user = useAuthStore((state) => state.user)

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Hola, ${user?.fullName.split(' ')[0] ?? 'bienvenido'}`}
        description="Este es el resumen ejecutivo de tu operación."
      />

      <Content>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard title="Ventas hoy" icon={<ShoppingCart className="size-4" />} loading />
          <KpiCard title="Ingresos" icon={<Wallet className="size-4" />} loading />
          <KpiCard title="Clientes nuevos" icon={<Users className="size-4" />} loading />
          <KpiCard title="Stock bajo" icon={<Package className="size-4" />} loading />
        </div>
      </Content>
    </div>
  )
}
