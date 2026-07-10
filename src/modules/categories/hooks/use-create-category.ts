import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { categoriesService } from '@/modules/categories/services/categories.service'
import { categoriesKeys } from '@/modules/categories/services/categories.keys'
import { catalogKeys } from '@/modules/products/services/product.keys'
import type { TCategoryFormValues } from '@/modules/categories/schemas/category.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateCategory() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TCategoryFormValues) => categoriesService.create(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: categoriesKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: catalogKeys.categories })
      notify.success('Categoría creada correctamente.')
      await navigate('/catalog/categories')
    },
  })
}
