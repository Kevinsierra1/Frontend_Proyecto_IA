import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'
import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { notify } from '@/shared/utils/notify'

export function useUpdateSupplier(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TSupplierFormValues) => suppliersService.update(id, values),
    onSuccess: async (supplier) => {
      await queryClient.invalidateQueries({ queryKey: suppliersKeys.lists() })
      queryClient.setQueryData(suppliersKeys.detail(id), supplier)
      notify.success('Proveedor actualizado correctamente.')
      await navigate(`/suppliers/${id}`)
    },
  })
}
