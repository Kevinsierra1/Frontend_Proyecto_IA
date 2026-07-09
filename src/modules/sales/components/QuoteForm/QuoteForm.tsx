import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import {
  computeQuoteTotals,
  QUOTE_FORM_DEFAULT_VALUES,
  quoteSchema,
  type TQuoteFormValues,
} from '@/modules/sales/schemas/quote.schema'
import { formatCurrencyCOP } from '@/utils/currency'
import { GeneralInfoSection } from './GeneralInfoSection'
import { ItemsSection } from './ItemsSection'
import { SummarySection } from './SummarySection'

export interface QuoteFormProps {
  defaultValues?: TQuoteFormValues
  onSubmit: (values: TQuoteFormValues) => void
  isSubmitting?: boolean
  submitLabel?: string
}

const SECTIONS = [
  { title: 'Información General' },
  { title: 'Productos' },
  { title: 'Resumen' },
] as const

/** Create quote form, split into sections mirroring the purchase order form. */
export function QuoteForm({
  defaultValues = QUOTE_FORM_DEFAULT_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Crear cotización',
}: QuoteFormProps) {
  const navigate = useNavigate()

  const form = useForm<TQuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues,
  })

  const items = useWatch({ control: form.control, name: 'items' })
  const customerId = useWatch({ control: form.control, name: 'customerId' })
  const totals = computeQuoteTotals(items ?? [])

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{SECTIONS[0].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <GeneralInfoSection control={form.control} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{SECTIONS[1].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <ItemsSection />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{SECTIONS[2].title}</CardTitle>
          </CardHeader>
          <CardContent>
            <SummarySection />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Confirmación</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm text-muted-foreground">
            <p>
              Estás a punto de crear una cotización con{' '}
              <strong className="text-foreground">{items?.length ?? 0}</strong> producto(s) por un total de{' '}
              <strong className="text-foreground">{formatCurrencyCOP(totals.total)}</strong>.
            </p>
            {!customerId && <p className="text-destructive">Selecciona un cliente para continuar.</p>}
          </CardContent>
        </Card>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  )
}
