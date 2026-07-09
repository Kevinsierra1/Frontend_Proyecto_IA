import { useParams } from 'react-router'

import { useCreditNote, useVoidCreditNote } from '@/modules/billing/hooks'
import { NoteDetailPageBase } from './NoteDetailPageBase'

export function CreditNoteDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <NoteDetailPageBase
      pageTitle="Nota crédito"
      voidConfirmLabel="Anular la nota crédito"
      useNote={useCreditNote}
      useVoidNote={useVoidCreditNote}
      id={id}
    />
  )
}
