import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { brandsService } from '@/modules/brands/services/brands.service'
import { brandsKeys } from '@/modules/brands/services/brands.keys'
import { catalogKeys } from '@/modules/products/services/product.keys'
import type { TBrandFormValues } from '@/modules/brands/schemas/brand.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateBrand() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TBrandFormValues) => brandsService.create(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: brandsKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: catalogKeys.brands })
      notify.success('Marca creada correctamente.')
      await navigate('/catalog/brands')
    },
  })
}
