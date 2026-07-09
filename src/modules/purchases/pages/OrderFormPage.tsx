import { useParams } from 'react-router'

import { OrderForm } from '@/modules/purchases/components'
import { useCreateOrder, useOrder, useUpdateOrder } from '@/modules/purchases/hooks'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

export function OrderFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)

  const { data: order, isLoading } = useOrder(id)
  const createOrder = useCreateOrder()
  const updateOrder = useUpdateOrder(id ?? '')

  const mutation = isEditMode ? updateOrder : createOrder

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar orden de compra' : 'Nueva orden de compra'}
        description="Completa la información del proveedor y los productos a solicitar."
      />

      <Content>
        {isEditMode && isLoading ? (
          <FormSkeleton fields={6} />
        ) : (
          <OrderForm
            mode={isEditMode ? 'edit' : 'create'}
            defaultValues={
              order
                ? {
                    supplierId: order.supplierId,
                    date: new Date(order.date),
                    estimatedDeliveryDate: order.estimatedDeliveryDate
                      ? new Date(order.estimatedDeliveryDate)
                      : null,
                    currency: order.currency,
                    notes: order.notes,
                    items: order.items,
                  }
                : undefined
            }
            onSubmit={(values) => mutation.mutate(values)}
            isSubmitting={mutation.isPending}
            submitLabel={isEditMode ? 'Guardar cambios' : 'Crear orden'}
          />
        )}
      </Content>
    </div>
  )
}
