import { http } from '@/services/http'
import type { ICategory } from '@/modules/categories/types/category.types'
import type { TCategoryFormValues } from '@/modules/categories/schemas/category.schema'

export const categoriesService = {
  async list(): Promise<ICategory[]> {
    const { data } = await http.get<ICategory[]>('/categories')
    return data
  },

  async create(values: TCategoryFormValues): Promise<ICategory> {
    const { data } = await http.post<ICategory>('/categories', values)
    return data
  },
}
