import { useParams } from 'react-router'

import { useDebitNote, useVoidDebitNote } from '@/modules/billing/hooks'
import { NoteDetailPageBase } from './NoteDetailPageBase'

export function DebitNoteDetailPage() {
  const { id } = useParams<{ id: string }>()

  return (
    <NoteDetailPageBase
      pageTitle="Nota débito"
      voidConfirmLabel="Anular la nota débito"
      useNote={useDebitNote}
      useVoidNote={useVoidDebitNote}
      id={id}
    />
  )
}
