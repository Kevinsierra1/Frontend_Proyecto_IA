import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'
import type { TCustomerFormValues } from '@/modules/customers/schemas/customer.schema'
import { notify } from '@/shared/utils/notify'

export function useUpdateCustomer(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TCustomerFormValues) => customersService.update(id, values),
    onSuccess: async (customer) => {
      await queryClient.invalidateQueries({ queryKey: customersKeys.lists() })
      queryClient.setQueryData(customersKeys.detail(id), customer)
      notify.success('Cliente actualizado correctamente.')
      await navigate(`/customers/${id}`)
    },
  })
}
