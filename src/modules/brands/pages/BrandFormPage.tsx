import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { TextareaField, TextField } from '@/shared/forms/fields'
import { Content, PageHeader } from '@/shared/layout'
import { useCreateBrand } from '@/modules/brands/hooks'
import { BRAND_FORM_DEFAULT_VALUES, brandSchema, type TBrandFormValues } from '@/modules/brands/schemas/brand.schema'

export function BrandFormPage() {
  const navigate = useNavigate()
  const createBrand = useCreateBrand()

  const form = useForm<TBrandFormValues>({
    resolver: zodResolver(brandSchema),
    defaultValues: BRAND_FORM_DEFAULT_VALUES,
  })

  const onSubmit = (values: TBrandFormValues) => {
    createBrand.mutate(values)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Nueva marca" description="Define el nombre de la marca y, opcionalmente, su país de origen." />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información General</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField control={form.control} name="name" label="Nombre" placeholder="Chivas Regal" required />
                <TextField control={form.control} name="country" label="País" placeholder="Escocia" />
                <TextareaField
                  control={form.control}
                  name="description"
                  label="Descripción"
                  rows={3}
                  className="sm:col-span-2"
                />
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={createBrand.isPending}>
                Cancelar
              </Button>
              <Button type="submit" loading={createBrand.isPending}>
                Crear marca
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
