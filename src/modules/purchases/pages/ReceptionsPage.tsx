import * as React from 'react'
import { useSearchParams } from 'react-router'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Content, PageHeader } from '@/shared/layout'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { ListSkeleton } from '@/shared/components/feedback/Skeletons'
import { SearchBar } from '@/shared/inputs/SearchBar'
import { ReceptionCard, ReceptionDialog } from '@/modules/purchases/components'
import { useReceptions, useSimpleListQueryParams } from '@/modules/purchases/hooks'

export function ReceptionsPage() {
  const [searchParams] = useSearchParams()
  const orderIdFromUrl = searchParams.get('orderId')
  const { params, setParams } = useSimpleListQueryParams()
  const { data, isLoading } = useReceptions(params)

  const [dialogOpen, setDialogOpen] = React.useState(Boolean(orderIdFromUrl))

  const receptions = data?.data ?? []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recepciones"
        description="Registra y consulta la mercancía recibida de tus proveedores."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => setDialogOpen(true)}>
            Registrar recepción
          </Button>
        }
      />

      <Content
        filters={
          <SearchBar
            value={params.search}
            onChange={(search) => setParams({ search })}
            placeholder="Buscar por orden o producto..."
            className="w-full max-w-sm"
          />
        }
      >
        {isLoading ? (
          <ListSkeleton items={6} />
        ) : receptions.length === 0 ? (
          <EmptyState
            title="Sin recepciones registradas."
            description="Las recepciones de mercancía aparecerán aquí."
            action={<Button onClick={() => setDialogOpen(true)}>Registrar primera recepción</Button>}
          />
        ) : (
          <div className="space-y-2">
            {receptions.map((reception) => (
              <ReceptionCard key={reception.id} reception={reception} />
            ))}
          </div>
        )}
      </Content>

      <ReceptionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialOrderId={orderIdFromUrl ?? undefined}
      />
    </div>
  )
}
