import { http } from '@/services/http'
import type { ISettings } from '@/modules/administration/types/settings.types'
import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'

export const settingsService = {
  async get(): Promise<ISettings> {
    const { data } = await http.get<ISettings>('/admin/settings')
    return data
  },

  async update(values: TSettingsFormValues): Promise<ISettings> {
    const { data } = await http.put<ISettings>('/admin/settings', values)
    return data
  },
}
