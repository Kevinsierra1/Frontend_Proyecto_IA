import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { ICollectionFilters, ICollectionListItem } from '@/modules/payments/types/collection.types'

export interface IListCollectionsParams extends ICollectionFilters {
  page: number
  pageSize: number
}

export const collectionsService = {
  async list(params: IListCollectionsParams): Promise<IPaginatedResponse<ICollectionListItem>> {
    const { data } = await http.get<IPaginatedResponse<ICollectionListItem>>('/payments/collections', { params })
    return data
  },
}
