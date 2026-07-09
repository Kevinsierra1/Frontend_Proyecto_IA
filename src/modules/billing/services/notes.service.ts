import { http } from '@/services/http'
import type { IPaginatedResponse } from '@/types/api.types'
import type { INoteFilters, INoteListItem } from '@/modules/billing/types/note.types'

export interface IListNotesParams extends INoteFilters {
  page: number
  pageSize: number
}

/**
 * Credit notes and debit notes share the exact same read-only lifecycle
 * (list, detail, void) — both are generated from an invoice rather than
 * created manually, so this factory avoids duplicating two identical
 * services that would only differ by base URL.
 */
export function createNoteService<TNote>(basePath: '/billing/credit-notes' | '/billing/debit-notes') {
  return {
    async list(params: IListNotesParams): Promise<IPaginatedResponse<INoteListItem>> {
      const { data } = await http.get<IPaginatedResponse<INoteListItem>>(basePath, { params })
      return data
    },

    async getById(id: string): Promise<TNote> {
      const { data } = await http.get<TNote>(`${basePath}/${id}`)
      return data
    },

    async void(id: string): Promise<void> {
      await http.post(`${basePath}/${id}/void`)
    },
  }
}
