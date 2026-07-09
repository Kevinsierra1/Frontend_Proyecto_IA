import { useMutation, useQueryClient } from '@tanstack/react-query'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'
import { notify } from '@/shared/utils/notify'

export function useDeactivateSupplier() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => suppliersService.deactivate(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: suppliersKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: suppliersKeys.detail(id) })
      notify.success('Proveedor desactivado.')
    },
  })
}
