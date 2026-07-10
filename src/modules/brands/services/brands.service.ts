import { http } from '@/services/http'
import type { IBrand } from '@/modules/brands/types/brand.types'
import type { TBrandFormValues } from '@/modules/brands/schemas/brand.schema'

export const brandsService = {
  async list(): Promise<IBrand[]> {
    const { data } = await http.get<IBrand[]>('/brands')
    return data
  },

  async create(values: TBrandFormValues): Promise<IBrand> {
    const { data } = await http.post<IBrand>('/brands', values)
    return data
  },
}
