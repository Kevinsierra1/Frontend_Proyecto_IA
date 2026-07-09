import { useMutation, useQueryClient } from '@tanstack/react-query'

import { customersService } from '@/modules/customers/services/customers.service'
import { customersKeys } from '@/modules/customers/services/customers.keys'
import { notify } from '@/shared/utils/notify'

export function useDeactivateCustomer() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => customersService.deactivate(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: customersKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: customersKeys.detail(id) })
      notify.success('Cliente desactivado.')
    },
  })
}
