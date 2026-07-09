import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type { IListNotesParams } from '@/modules/billing/services/notes.service'
import type { INoteListItem } from '@/modules/billing/types/note.types'
import { notify } from '@/shared/utils/notify'
import type { IPaginatedResponse } from '@/types/api.types'

interface INoteKeys {
  lists: () => readonly unknown[]
  list: (params: IListNotesParams) => readonly unknown[]
  details: () => readonly unknown[]
  detail: (id: string) => readonly unknown[]
}

interface INoteService<TNote> {
  list: (params: IListNotesParams) => Promise<IPaginatedResponse<INoteListItem>>
  getById: (id: string) => Promise<TNote>
  void: (id: string) => Promise<void>
}

/** Builds the list/detail/void hooks shared by credit notes and debit notes, which only differ by endpoint. */
export function createNoteHooks<TNote>(service: INoteService<TNote>, keys: INoteKeys, successMessage: string) {
  function useNotesList(params: IListNotesParams) {
    return useQuery({
      queryKey: keys.list(params),
      queryFn: () => service.list(params),
      placeholderData: keepPreviousData,
    })
  }

  function useNoteDetail(id: string | undefined) {
    return useQuery({
      queryKey: keys.detail(id ?? ''),
      queryFn: () => service.getById(id ?? ''),
      enabled: Boolean(id),
    })
  }

  function useVoidNote() {
    const queryClient = useQueryClient()

    return useMutation({
      mutationFn: (id: string) => service.void(id),
      onSuccess: async (_data, id) => {
        await queryClient.invalidateQueries({ queryKey: keys.lists() })
        await queryClient.invalidateQueries({ queryKey: keys.detail(id) })
        notify.success(successMessage)
      },
    })
  }

  return { useNotesList, useNoteDetail, useVoidNote }
}
