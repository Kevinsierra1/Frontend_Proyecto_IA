import { creditNotesService } from '@/modules/billing/services/credit-notes.service'
import { creditNotesKeys } from '@/modules/billing/services/billing.keys'
import type { ICreditNote } from '@/modules/billing/types/note.types'
import { createNoteHooks } from './use-notes-factory'

const hooks = createNoteHooks<ICreditNote>(creditNotesService, creditNotesKeys, 'Nota crédito anulada correctamente.')

export const useCreditNotes = hooks.useNotesList
export const useCreditNote = hooks.useNoteDetail
export const useVoidCreditNote = hooks.useVoidNote
