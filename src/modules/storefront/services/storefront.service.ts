import { storefrontHttp } from '@/services/storefrontHttp'
import type { IPaginatedResponse } from '@/types/api.types'
import type {
  IOrderListItem,
  IPlaceOrderPayload,
  IPlaceOrderResponse,
  IStorefrontCategory,
  IStorefrontPaymentMethod,
  IStorefrontProduct,
} from '@/modules/storefront/types/storefront.types'

export const storefrontService = {
  async listProducts(search?: string): Promise<IStorefrontProduct[]> {
    const { data } = await storefrontHttp.get<IStorefrontProduct[]>('/storefront/products', {
      params: search ? { search } : undefined,
    })
    return data
  },

  async getProduct(id: string): Promise<IStorefrontProduct> {
    const { data } = await storefrontHttp.get<IStorefrontProduct>(`/storefront/products/${id}`)
    return data
  },

  async listCategories(): Promise<IStorefrontCategory[]> {
    const { data } = await storefrontHttp.get<IStorefrontCategory[]>('/storefront/categories')
    return data
  },

  async listPaymentMethods(): Promise<IStorefrontPaymentMethod[]> {
    const { data } = await storefrontHttp.get<IStorefrontPaymentMethod[]>('/storefront/payment-methods')
    return data
  },

  async placeOrder(payload: IPlaceOrderPayload): Promise<IPlaceOrderResponse> {
    const { data } = await storefrontHttp.post<IPlaceOrderResponse>('/storefront/orders', payload)
    return data
  },

  async getMyOrders(page: number, pageSize: number): Promise<IPaginatedResponse<IOrderListItem>> {
    const { data } = await storefrontHttp.get<IPaginatedResponse<IOrderListItem>>('/storefront/orders', {
      params: { page, pageSize },
    })
    return data
  },
}
