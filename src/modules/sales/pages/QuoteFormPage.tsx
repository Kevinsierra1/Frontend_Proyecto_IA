import { QuoteForm } from '@/modules/sales/components'
import { useCreateQuote } from '@/modules/sales/hooks'
import { Content, PageHeader } from '@/shared/layout'

export function QuoteFormPage() {
  const createQuote = useCreateQuote()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nueva cotización"
        description="Completa la información del cliente y los productos a cotizar."
      />

      <Content>
        <QuoteForm
          onSubmit={(values) => createQuote.mutate(values)}
          isSubmitting={createQuote.isPending}
          submitLabel="Crear cotización"
        />
      </Content>
    </div>
  )
}
