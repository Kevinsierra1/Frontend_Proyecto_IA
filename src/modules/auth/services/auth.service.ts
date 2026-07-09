import { http } from '@/services/http'
import type {
  IAuthSession,
  IForgotPasswordPayload,
  ILoginCredentials,
  IResetPasswordPayload,
} from '@/modules/auth/types/auth.types'

export const authService = {
  async login(credentials: ILoginCredentials): Promise<IAuthSession> {
    const { data } = await http.post<IAuthSession>('/auth/login', credentials)
    return data
  },

  async logout(): Promise<void> {
    await http.post('/auth/logout')
  },

  async forgotPassword(payload: IForgotPasswordPayload): Promise<void> {
    await http.post('/auth/forgot-password', payload)
  },

  async resetPassword(payload: IResetPasswordPayload): Promise<void> {
    await http.post('/auth/reset-password', payload)
  },

  async getCurrentUser(): Promise<IAuthSession['user']> {
    const { data } = await http.get<IAuthSession['user']>('/auth/me')
    return data
  },
}
