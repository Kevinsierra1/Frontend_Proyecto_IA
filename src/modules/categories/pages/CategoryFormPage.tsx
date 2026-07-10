import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { SelectField, TextareaField, TextField } from '@/shared/forms/fields'
import { Content, PageHeader } from '@/shared/layout'
import { useCategories, useCreateCategory } from '@/modules/categories/hooks'
import {
  CATEGORY_FORM_DEFAULT_VALUES,
  categorySchema,
  type TCategoryFormValues,
} from '@/modules/categories/schemas/category.schema'

export function CategoryFormPage() {
  const navigate = useNavigate()
  const { data: categories = [] } = useCategories()
  const createCategory = useCreateCategory()

  const form = useForm<TCategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: CATEGORY_FORM_DEFAULT_VALUES,
  })

  const onSubmit = (values: TCategoryFormValues) => {
    createCategory.mutate(values)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Nueva categoría" description="Define el nombre y, opcionalmente, la categoría padre." />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información General</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField control={form.control} name="name" label="Nombre" placeholder="Whisky" required />
                <SelectField
                  control={form.control}
                  name="parentCategoryId"
                  label="Categoría padre"
                  placeholder="Sin categoría padre"
                  options={categories.map((category) => ({ value: category.id, label: category.name }))}
                />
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
              <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={createCategory.isPending}>
                Cancelar
              </Button>
              <Button type="submit" loading={createCategory.isPending}>
                Crear categoría
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
