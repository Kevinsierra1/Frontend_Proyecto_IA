import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { taxesService } from '@/modules/taxes/services/taxes.service'
import { taxesKeys } from '@/modules/taxes/services/taxes.keys'
import { notify } from '@/shared/utils/notify'

export function useUpdateTaxRate(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (rate: number) => taxesService.updateRate(id, rate),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taxesKeys.lists() })
      notify.success('Tasa actualizada correctamente.')
      await navigate('/catalog/taxes')
    },
  })
}
