import { storefrontHttp } from '@/services/storefrontHttp'
import type {
  ICustomerAuthSession,
  ILoginCustomerPayload,
  IRegisterCustomerPayload,
} from '@/modules/storefront/types/storefront.types'

export const storefrontAuthService = {
  async register(payload: IRegisterCustomerPayload): Promise<ICustomerAuthSession> {
    const { data } = await storefrontHttp.post<ICustomerAuthSession>('/storefront/auth/register', payload)
    return data
  },

  async login(payload: ILoginCustomerPayload): Promise<ICustomerAuthSession> {
    const { data } = await storefrontHttp.post<ICustomerAuthSession>('/storefront/auth/login', payload)
    return data
  },
}
