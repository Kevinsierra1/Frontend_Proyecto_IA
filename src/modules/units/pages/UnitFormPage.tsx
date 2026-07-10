import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { TextField } from '@/shared/forms/fields'
import { Content, PageHeader } from '@/shared/layout'
import { useCreateUnit } from '@/modules/units/hooks'
import { UNIT_FORM_DEFAULT_VALUES, unitSchema, type TUnitFormValues } from '@/modules/units/schemas/unit.schema'

export function UnitFormPage() {
  const navigate = useNavigate()
  const createUnit = useCreateUnit()

  const form = useForm<TUnitFormValues>({
    resolver: zodResolver(unitSchema),
    defaultValues: UNIT_FORM_DEFAULT_VALUES,
  })

  const onSubmit = (values: TUnitFormValues) => {
    createUnit.mutate(values)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Nueva unidad" description="Define el nombre de la unidad de medida." />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información General</CardTitle>
              </CardHeader>
              <CardContent>
                <TextField control={form.control} name="name" label="Nombre" placeholder="Botella" required />
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={createUnit.isPending}>
                Cancelar
              </Button>
              <Button type="submit" loading={createUnit.isPending}>
                Crear unidad
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
