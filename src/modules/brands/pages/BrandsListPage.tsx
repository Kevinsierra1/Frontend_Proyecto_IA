import { useNavigate } from 'react-router'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { useBrands } from '@/modules/brands/hooks'
import { buildBrandsColumns } from './brands-columns'

export function BrandsListPage() {
  const navigate = useNavigate()
  const { data, isLoading } = useBrands()

  const columns = buildBrandsColumns()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Marcas"
        description="Administra las marcas usadas para clasificar los productos."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/catalog/brands/new')}>
            Nueva marca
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
            title: 'Aún no existen marcas registradas.',
            description: 'Crea la primera marca para clasificar tus productos.',
            action: <Button onClick={() => navigate('/catalog/brands/new')}>Crear primera marca</Button>,
          }}
        />
      </Content>
    </div>
  )
}
