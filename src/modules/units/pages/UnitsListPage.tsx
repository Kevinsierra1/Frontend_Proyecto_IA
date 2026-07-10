import { useNavigate } from 'react-router'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { useUnits } from '@/modules/units/hooks'
import { buildUnitsColumns } from './units-columns'

export function UnitsListPage() {
  const navigate = useNavigate()
  const { data, isLoading } = useUnits()

  const columns = buildUnitsColumns()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Unidades"
        description="Administra las unidades de medida usadas por los productos."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/catalog/units/new')}>
            Nueva unidad
          </Button>
        }
      />

      <Content>
        <DataTable
          columns={columns}
          data={data ?? []}
          isLoading={isLoading}
          searchPlaceholder="Buscar por nombre..."
          emptyState={{
            title: 'Aún no existen unidades registradas.',
            description: 'Crea la primera unidad de medida para tus productos.',
            action: <Button onClick={() => navigate('/catalog/units/new')}>Crear primera unidad</Button>,
          }}
        />
      </Content>
    </div>
  )
}
