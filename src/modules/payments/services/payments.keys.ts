import type { IListCollectionsParams } from './collections.service'

export const paymentMethodsKeys = {
  all: ['payments', 'methods'] as const,
  list: () => [...paymentMethodsKeys.all, 'list'] as const,
}

export const collectionsKeys = {
  all: ['payments', 'collections'] as const,
  list: (params: IListCollectionsParams) => [...collectionsKeys.all, 'list', params] as const,
}
