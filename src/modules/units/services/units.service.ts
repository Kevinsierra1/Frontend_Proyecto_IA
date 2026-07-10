import { http } from '@/services/http'
import type { IUnit } from '@/modules/units/types/unit.types'
import type { TUnitFormValues } from '@/modules/units/schemas/unit.schema'

export const unitsService = {
  async list(): Promise<IUnit[]> {
    const { data } = await http.get<IUnit[]>('/units')
    return data
  },

  async create(values: TUnitFormValues): Promise<IUnit> {
    const { data } = await http.post<IUnit>('/units', values)
    return data
  },
}
