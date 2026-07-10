import { useNavigate } from 'react-router'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { DataTable } from '@/shared/table/DataTable'
import { useCategories } from '@/modules/categories/hooks'
import { buildCategoriesColumns } from './categories-columns'

export function CategoriesListPage() {
  const navigate = useNavigate()
  const { data, isLoading } = useCategories()

  const columns = buildCategoriesColumns()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categorías"
        description="Administra las categorías usadas para clasificar los productos."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/catalog/categories/new')}>
            Nueva categoría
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
            title: 'Aún no existen categorías registradas.',
            description: 'Crea la primera categoría para clasificar tus productos.',
            action: <Button onClick={() => navigate('/catalog/categories/new')}>Crear primera categoría</Button>,
          }}
        />
      </Content>
    </div>
  )
}
