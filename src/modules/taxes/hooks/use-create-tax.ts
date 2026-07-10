import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { taxesService } from '@/modules/taxes/services/taxes.service'
import { taxesKeys } from '@/modules/taxes/services/taxes.keys'
import type { TTaxFormValues } from '@/modules/taxes/schemas/tax.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateTax() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TTaxFormValues) => taxesService.create(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taxesKeys.lists() })
      notify.success('Impuesto creado correctamente.')
      await navigate('/catalog/taxes')
    },
  })
}
