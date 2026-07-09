import { useParams } from 'react-router'

import { CustomerForm } from '@/modules/customers/components'
import { useCreateCustomer, useCustomer, useUpdateCustomer } from '@/modules/customers/hooks'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

export function CustomerFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)

  const { data: customer, isLoading } = useCustomer(id)
  const createCustomer = useCreateCustomer()
  const updateCustomer = useUpdateCustomer(id ?? '')

  const mutation = isEditMode ? updateCustomer : createCustomer

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar cliente' : 'Nuevo cliente'}
        description={
          isEditMode ? 'Actualiza la información del cliente.' : 'Completa la información del cliente por secciones.'
        }
      />

      <Content>
        {isEditMode && isLoading ? (
          <FormSkeleton fields={6} />
        ) : (
          <CustomerForm
            defaultValues={
              customer
                ? {
                    document: customer.document,
                    documentType: customer.documentType,
                    firstName: customer.firstName,
                    lastName: customer.lastName,
                    birthDate: customer.birthDate ? new Date(customer.birthDate) : null,
                    status: customer.status,
                    phone: customer.phone,
                    mobile: customer.mobile,
                    email: customer.email,
                    country: customer.country,
                    department: customer.department,
                    city: customer.city,
                    address: customer.address,
                    isFrequent: customer.isFrequent,
                    creditLimit: customer.creditLimit,
                    notes: customer.notes,
                  }
                : undefined
            }
            onSubmit={(values) => mutation.mutate(values)}
            isSubmitting={mutation.isPending}
            submitLabel={isEditMode ? 'Guardar cambios' : 'Crear cliente'}
          />
        )}
      </Content>
    </div>
  )
}
