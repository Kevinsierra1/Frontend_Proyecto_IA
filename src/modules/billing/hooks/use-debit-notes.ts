import { debitNotesService } from '@/modules/billing/services/debit-notes.service'
import { debitNotesKeys } from '@/modules/billing/services/billing.keys'
import type { IDebitNote } from '@/modules/billing/types/note.types'
import { createNoteHooks } from './use-notes-factory'

const hooks = createNoteHooks<IDebitNote>(debitNotesService, debitNotesKeys, 'Nota débito anulada correctamente.')

export const useDebitNotes = hooks.useNotesList
export const useDebitNote = hooks.useNoteDetail
export const useVoidDebitNote = hooks.useVoidNote
