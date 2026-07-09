import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'
import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateCustomer() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TCustomerFormValues) => customersService.create(values),
    onSuccess: async (customer) => {
      await queryClient.invalidateQueries({ queryKey: customersKeys.lists() })
      notify.success('Cliente creado correctamente.')
      await navigate(`/customers/${customer.id}`)
    },
  })
}
