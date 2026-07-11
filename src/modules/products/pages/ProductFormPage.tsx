import { useParams } from 'react-router'

import { ProductForm } from '@/modules/products/components'
import { useCreateProduct, useProduct, useUpdateProduct } from '@/modules/products/hooks'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

export function ProductFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)

  const { data: product, isLoading } = useProduct(id)
  const createProduct = useCreateProduct()
  const updateProduct = useUpdateProduct(id ?? '')

  const mutation = isEditMode ? updateProduct : createProduct

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar producto' : 'Nuevo producto'}
        description={
          isEditMode
            ? 'Actualiza la información del producto.'
            : 'Completa la información del producto por secciones.'
        }
      />

      <Content>
        {isEditMode && isLoading ? (
          <FormSkeleton fields={6} />
        ) : (
          <ProductForm
            defaultValues={product}
            onSubmit={(values) => mutation.mutate(values)}
            isSubmitting={mutation.isPending}
            submitLabel={isEditMode ? 'Guardar cambios' : 'Crear producto'}
            isEditMode={isEditMode}
          />
        )}
      </Content>
    </div>
  )
}
