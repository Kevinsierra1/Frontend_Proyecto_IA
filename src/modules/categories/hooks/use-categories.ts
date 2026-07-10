import { useQuery } from '@tanstack/react-query'

import { categoriesService } from '@/modules/categories/services/categories.service'
import { categoriesKeys } from '@/modules/categories/services/categories.keys'

export function useCategories() {
  return useQuery({
    queryKey: categoriesKeys.lists(),
    queryFn: () => categoriesService.list(),
  })
}
