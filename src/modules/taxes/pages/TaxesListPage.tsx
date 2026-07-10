import * as React from 'react'
import { useNavigate } from 'react-router'
import { Pencil, Plus, Power } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/shared/dialogs'
import { Content, PageHeader } from '@/shared/layout'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { useSetTaxActive, useTaxes } from '@/modules/taxes/hooks'
import type { ITax } from '@/modules/taxes/types/tax.types'
import { buildTaxesColumns } from './taxes-columns'

export function TaxesListPage() {
  const navigate = useNavigate()
  const { data, isLoading } = useTaxes()

  const setTaxActive = useSetTaxActive()
  const [taxToToggle, setTaxToToggle] = React.useState<ITax | null>(null)

  const buildActions = (tax: ITax): ActionsDropdownAction[] => [
    { label: 'Editar tasa', icon: Pencil, onClick: () => void navigate(`/catalog/taxes/${tax.id}/edit`) },
    {
      label: tax.isActive ? 'Desactivar' : 'Activar',
      icon: Power,
      variant: tax.isActive ? 'destructive' : 'default',
      separatorBefore: true,
      onClick: () => setTaxToToggle(tax),
    },
  ]

  const columns = buildTaxesColumns({ renderActions: (tax) => <ActionsDropdown actions={buildActions(tax)} /> })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Impuestos"
        description="Administra los impuestos aplicables a los productos."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/catalog/taxes/new')}>
            Nuevo impuesto
          </Button>
        }
      />

      <Content>
        <DataTable
          columns={columns}
          data={data ?? []}
          isLoading={isLoading}
          searchPlaceholder="Buscar por nombre..."
          onRowClick={(tax) => navigate(`/catalog/taxes/${tax.id}/edit`)}
          emptyState={{
            title: 'Aún no existen impuestos registrados.',
            description: 'Crea el primer impuesto para aplicarlo a tus productos.',
            action: <Button onClick={() => navigate('/catalog/taxes/new')}>Crear primer impuesto</Button>,
          }}
        />
      </Content>

      <ConfirmDialog
        open={Boolean(taxToToggle)}
        onOpenChange={(open) => !open && setTaxToToggle(null)}
        title={
          taxToToggle?.isActive
            ? `¿Desactivar el impuesto "${taxToToggle?.name}"?`
            : `¿Activar el impuesto "${taxToToggle?.name}"?`
        }
        description={
          taxToToggle?.isActive
            ? 'Dejará de aplicarse a nuevos productos. Podrás reactivarlo más adelante.'
            : 'Volverá a estar disponible para aplicarse a productos.'
        }
        confirmLabel={taxToToggle?.isActive ? 'Desactivar' : 'Activar'}
        variant={taxToToggle?.isActive ? 'danger' : 'primary'}
        loading={setTaxActive.isPending}
        onConfirm={() => {
          if (!taxToToggle) return
          setTaxActive.mutate(
            { id: taxToToggle.id, isActive: !taxToToggle.isActive },
            { onSuccess: () => setTaxToToggle(null) },
          )
        }}
      />
    </div>
  )
}
