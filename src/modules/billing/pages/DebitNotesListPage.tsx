import { useDebitNotes, useVoidDebitNote } from '@/modules/billing/hooks'
import { NoteListPageBase } from './NoteListPageBase'

export function DebitNotesListPage() {
  return (
    <NoteListPageBase
      title="Notas Débito"
      description="Cargos adicionales sobre una factura (intereses, cobros extra, correcciones)."
      basePath="/billing/debit-notes"
      emptyTitle="Aún no existen notas débito."
      useNotes={useDebitNotes}
      useVoidNote={useVoidDebitNote}
      voidConfirmTitle={(note) => `¿Anular la nota débito "${note.number}"?`}
    />
  )
}
