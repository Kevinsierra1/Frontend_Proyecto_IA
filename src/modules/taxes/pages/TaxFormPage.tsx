import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { PercentageField, SelectField, TextField } from '@/shared/forms/fields'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { TAX_TYPE_OPTIONS } from '@/modules/taxes/constants/tax.constants'
import { useCreateTax, useTax, useUpdateTaxRate } from '@/modules/taxes/hooks'
import { TAX_FORM_DEFAULT_VALUES, taxSchema, type TTaxFormValues } from '@/modules/taxes/schemas/tax.schema'

export function TaxFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()

  const { data: tax, isLoading } = useTax(id)
  const createTax = useCreateTax()
  const updateTaxRate = useUpdateTaxRate(id ?? '')

  const form = useForm<TTaxFormValues>({
    resolver: zodResolver(taxSchema),
    defaultValues: TAX_FORM_DEFAULT_VALUES,
    values: tax ? { name: tax.name, taxType: tax.taxType, rate: tax.rate } : undefined,
  })

  const onSubmit = (values: TTaxFormValues) => {
    if (isEditMode) {
      updateTaxRate.mutate(values.rate)
    } else {
      createTax.mutate(values)
    }
  }

  const mutation = isEditMode ? updateTaxRate : createTax

  if (isEditMode && isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Impuesto" />
        <Content>
          <FormSkeleton fields={3} />
        </Content>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar tasa del impuesto' : 'Nuevo impuesto'}
        description={
          isEditMode
            ? 'Solo la tasa puede modificarse. El nombre y tipo quedan fijos una vez creado el impuesto.'
            : 'Define el nombre, tipo y tasa del impuesto.'
        }
      />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información General</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField
                  control={form.control}
                  name="name"
                  label="Nombre"
                  placeholder="IVA General"
                  required
                  disabled={isEditMode}
                />
                <SelectField
                  control={form.control}
                  name="taxType"
                  label="Tipo"
                  options={TAX_TYPE_OPTIONS}
                  required
                  disabled={isEditMode}
                />
                <PercentageField control={form.control} name="rate" label="Tasa" required />
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={mutation.isPending}>
                Cancelar
              </Button>
              <Button type="submit" loading={mutation.isPending}>
                {isEditMode ? 'Guardar cambios' : 'Crear impuesto'}
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
