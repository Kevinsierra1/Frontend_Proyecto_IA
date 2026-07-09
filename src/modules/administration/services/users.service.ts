import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { IRoleOption, IUser, IUserFilters, IUserListItem } from '@/modules/administration/types/user.types'
import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'

export interface IListUsersParams extends IUserFilters {
  page: number
  pageSize: number
}

export const usersService = {
  async list(params: IListUsersParams): Promise<IPaginatedResponse<IUserListItem>> {
    const { data } = await http.get<IPaginatedResponse<IUserListItem>>('/admin/users', { params })
    return data
  },

  async getById(id: string): Promise<IUser> {
    const { data } = await http.get<IUser>(`/admin/users/${id}`)
    return data
  },

  async create(values: TUserFormValues): Promise<IUser> {
    const { data } = await http.post<IUser>('/admin/users', values)
    return data
  },

  async update(id: string, values: TUserFormValues): Promise<IUser> {
    const { data } = await http.put<IUser>(`/admin/users/${id}`, values)
    return data
  },

  async resetPassword(id: string): Promise<void> {
    await http.post(`/admin/users/${id}/reset-password`)
  },

  async block(id: string): Promise<void> {
    await http.post(`/admin/users/${id}/block`)
  },

  async activate(id: string): Promise<void> {
    await http.post(`/admin/users/${id}/activate`)
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/admin/users/${id}/deactivate`)
  },

  async getRoleOptions(): Promise<IRoleOption[]> {
    const { data } = await http.get<IRoleOption[]>('/admin/roles/options')
    return data
  },
}
