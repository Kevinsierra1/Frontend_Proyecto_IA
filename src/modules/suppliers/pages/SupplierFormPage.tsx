import { useParams } from 'react-router'

import { SupplierForm } from '@/modules/suppliers/components'
import { useCreateSupplier, useSupplier, useUpdateSupplier } from '@/modules/suppliers/hooks'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

export function SupplierFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)

  const { data: supplier, isLoading } = useSupplier(id)
  const createSupplier = useCreateSupplier()
  const updateSupplier = useUpdateSupplier(id ?? '')

  const mutation = isEditMode ? updateSupplier : createSupplier

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar proveedor' : 'Nuevo proveedor'}
        description={
          isEditMode
            ? 'Actualiza la información del proveedor.'
            : 'Completa la información del proveedor por secciones.'
        }
      />

      <Content>
        {isEditMode && isLoading ? (
          <FormSkeleton fields={6} />
        ) : (
          <SupplierForm
            defaultValues={supplier ?? undefined}
            onSubmit={(values) => mutation.mutate(values)}
            isSubmitting={mutation.isPending}
            submitLabel={isEditMode ? 'Guardar cambios' : 'Crear proveedor'}
          />
        )}
      </Content>
    </div>
  )
}
