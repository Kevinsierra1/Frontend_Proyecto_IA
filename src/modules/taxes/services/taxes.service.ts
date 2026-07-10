import { http } from '@/services/http'
import type { ITax } from '@/modules/taxes/types/tax.types'
import type { TTaxFormValues } from '@/modules/taxes/schemas/tax.schema'

export const taxesService = {
  async list(): Promise<ITax[]> {
    const { data } = await http.get<ITax[]>('/taxes')
    return data
  },

  async create(values: TTaxFormValues): Promise<ITax> {
    const { data } = await http.post<ITax>('/taxes', values)
    return data
  },

  async updateRate(id: string, rate: number): Promise<ITax> {
    const { data } = await http.put<ITax>(`/taxes/${id}/rate`, { rate })
    return data
  },

  async setActive(id: string, isActive: boolean): Promise<ITax> {
    const { data } = await http.post<ITax>(`/taxes/${id}/${isActive ? 'activate' : 'deactivate'}`)
    return data
  },
}
