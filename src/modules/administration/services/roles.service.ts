import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { IRole, IRoleFilters, IRoleListItem } from '@/modules/administration/types/role.types'
import type { TRoleFormValues } from '@/modules/administration/schemas/role.schema'

export interface IListRolesParams extends IRoleFilters {
  page: number
  pageSize: number
}

export const rolesService = {
  async list(params: IListRolesParams): Promise<IPaginatedResponse<IRoleListItem>> {
    const { data } = await http.get<IPaginatedResponse<IRoleListItem>>('/admin/roles', { params })
    return data
  },

  async getById(id: string): Promise<IRole> {
    const { data } = await http.get<IRole>(`/admin/roles/${id}`)
    return data
  },

  async create(values: TRoleFormValues): Promise<IRole> {
    const { data } = await http.post<IRole>('/admin/roles', values)
    return data
  },

  async update(id: string, values: TRoleFormValues): Promise<IRole> {
    const { data } = await http.put<IRole>(`/admin/roles/${id}`, values)
    return data
  },

  async deactivate(id: string): Promise<void> {
    await http.post(`/admin/roles/${id}/deactivate`)
  },
}
