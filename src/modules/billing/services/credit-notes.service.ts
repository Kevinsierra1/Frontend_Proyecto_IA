import { createNoteService } from '@/modules/billing/services/notes.service'
import type { ICreditNote } from '@/modules/billing/types/note.types'

export const creditNotesService = createNoteService<ICreditNote>('/billing/credit-notes')
