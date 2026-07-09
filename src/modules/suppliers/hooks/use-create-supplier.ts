import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { suppliersService } from '@/modules/suppliers/services/suppliers.service'
import { suppliersKeys } from '@/modules/suppliers/services/suppliers.keys'
import type { TSupplierFormValues } from '@/modules/suppliers/schemas/supplier.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateSupplier() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TSupplierFormValues) => suppliersService.create(values),
    onSuccess: async (supplier) => {
      await queryClient.invalidateQueries({ queryKey: suppliersKeys.lists() })
      notify.success('Proveedor creado correctamente.')
      await navigate(`/suppliers/${supplier.id}`)
    },
  })
}
