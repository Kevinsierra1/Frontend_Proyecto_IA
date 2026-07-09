import * as React from 'react'
import { Link } from 'react-router'
import { XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/shared/dialogs'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { NOTE_STATUS_LABEL, NOTE_STATUS_VARIANT } from '@/modules/billing/constants/billing.constants'
import { ENoteStatus } from '@/modules/billing/types/note.types'
import { formatCurrencyCOP } from '@/utils/currency'

interface INoteDetail {
  id: string
  number: string
  date: string
  status: ENoteStatus
  invoiceId: string
  invoiceNumber: string
  customerName: string
  reason: string
  amount: number
}

export interface NoteDetailPageBaseProps {
  pageTitle: string
  voidConfirmLabel: string
  useNote: (id: string | undefined) => { data: INoteDetail | undefined; isLoading: boolean }
  useVoidNote: () => {
    mutate: (id: string, options?: { onSuccess?: () => void }) => void
    isPending: boolean
  }
  id: string | undefined
}

/** Shared read-only detail page for credit notes and debit notes (no line items — just the adjustment). */
export function NoteDetailPageBase({ pageTitle, voidConfirmLabel, useNote, useVoidNote, id }: NoteDetailPageBaseProps) {
  const { data: note, isLoading } = useNote(id)
  const voidNote = useVoidNote()
  const [confirmVoidOpen, setConfirmVoidOpen] = React.useState(false)

  if (isLoading || !note) {
    return (
      <div className="space-y-6">
        <PageHeader title={pageTitle} />
        <Content>
          <CardSkeleton />
        </Content>
      </div>
    )
  }

  const canVoid = note.status !== ENoteStatus.VOIDED

  return (
    <div className="space-y-6">
      <PageHeader
        title={note.number}
        description={`Emitida el ${format(new Date(note.date), 'd MMM yyyy', { locale: es })}`}
        actions={
          canVoid ? (
            <Button variant="danger" leftIcon={<XCircle className="size-4" />} onClick={() => setConfirmVoidOpen(true)}>
              Anular
            </Button>
          ) : undefined
        }
      />

      <Content>
        <Card className="max-w-xl gap-3 py-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground">Detalle</CardTitle>
            <Badge variant={NOTE_STATUS_VARIANT[note.status]}>{NOTE_STATUS_LABEL[note.status]}</Badge>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Cliente</span>
              <span className="font-medium text-foreground">{note.customerName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Factura relacionada</span>
              <Link to={`/billing/invoices/${note.invoiceId}`} className="font-medium text-primary hover:underline">
                {note.invoiceNumber}
              </Link>
            </div>
            <div className="flex items-center justify-between border-t pt-2">
              <span className="text-muted-foreground">Motivo</span>
              <span className="font-medium text-foreground">{note.reason}</span>
            </div>
            <div className="flex items-center justify-between border-t pt-2">
              <span className="text-muted-foreground">Valor</span>
              <span className="text-base font-semibold text-foreground">{formatCurrencyCOP(note.amount)}</span>
            </div>
          </CardContent>
        </Card>
      </Content>

      <ConfirmDialog
        open={confirmVoidOpen}
        onOpenChange={setConfirmVoidOpen}
        title={`¿${voidConfirmLabel} "${note.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular"
        loading={voidNote.isPending}
        onConfirm={() => {
          voidNote.mutate(note.id, { onSuccess: () => setConfirmVoidOpen(false) })
        }}
      />
    </div>
  )
}
