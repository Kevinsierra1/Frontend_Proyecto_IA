import { useMutation, useQueryClient } from '@tanstack/react-query'

import { taxesService } from '@/modules/taxes/services/taxes.service'
import { taxesKeys } from '@/modules/taxes/services/taxes.keys'
import { notify } from '@/shared/utils/notify'

export function useSetTaxActive() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) => taxesService.setActive(id, isActive),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({ queryKey: taxesKeys.lists() })
      notify.success(variables.isActive ? 'Impuesto activado.' : 'Impuesto desactivado.')
    },
  })
}
