import { useCreditNotes, useVoidCreditNote } from '@/modules/billing/hooks'
import { NoteListPageBase } from './NoteListPageBase'

export function CreditNotesListPage() {
  return (
    <NoteListPageBase
      title="Notas Crédito"
      description="Ajustes que reducen el valor de una factura (devoluciones, descuentos, correcciones)."
      basePath="/billing/credit-notes"
      emptyTitle="Aún no existen notas crédito."
      useNotes={useCreditNotes}
      useVoidNote={useVoidCreditNote}
      voidConfirmTitle={(note) => `¿Anular la nota crédito "${note.number}"?`}
    />
  )
}
