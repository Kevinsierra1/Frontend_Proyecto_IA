import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  PRODUCT_FORM_DEFAULT_VALUES,
  productSchema,
  type TProductFormValues,
} from '@/modules/products/schemas/product.schema'
import { ClassificationTab } from './ClassificationTab'
import { CommercialTab } from './CommercialTab'
import { GeneralInfoTab } from './GeneralInfoTab'

export interface ProductFormProps {
  defaultValues?: TProductFormValues
  onSubmit: (values: TProductFormValues) => void
  isSubmitting?: boolean
  submitLabel?: string
  /** True when editing an existing product — locks the SKU field (immutable once created). */
  isEditMode?: boolean
}

const TABS = [
  { value: 'general', label: 'Información General' },
  { value: 'classification', label: 'Clasificación' },
  { value: 'commercial', label: 'Comercial' },
] as const

/** Create/Edit product form, split into tabs instead of one long form. Presentaciones/imágenes/
 * códigos de barra viven en sus propias pestañas del detalle del producto, no aquí — son
 * sub-recursos que solo tienen sentido una vez el producto ya existe. */
export function ProductForm({
  defaultValues = PRODUCT_FORM_DEFAULT_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Guardar producto',
  isEditMode = false,
}: ProductFormProps) {
  const navigate = useNavigate()

  const form = useForm<TProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues,
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <Tabs defaultValue="general">
          <TabsList className="w-full flex-wrap sm:w-auto">
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 rounded-card border bg-card p-6">
            <TabsContent value="general">
              <GeneralInfoTab control={form.control} skuLocked={isEditMode} />
            </TabsContent>
            <TabsContent value="classification">
              <ClassificationTab control={form.control} />
            </TabsContent>
            <TabsContent value="commercial">
              <CommercialTab control={form.control} />
            </TabsContent>
          </div>
        </Tabs>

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
