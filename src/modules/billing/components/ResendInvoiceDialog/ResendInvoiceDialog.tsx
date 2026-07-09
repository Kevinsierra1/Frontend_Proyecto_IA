import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Modal } from '@/shared/dialogs/Modal'
import { TextField } from '@/shared/forms/fields'
import { useResendInvoice } from '@/modules/billing/hooks'
import { resendInvoiceSchema, type TResendInvoiceFormValues } from '@/modules/billing/schemas/resend-invoice.schema'

export interface ResendInvoiceDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  invoiceId: string
  defaultEmail: string | null
}

/** Modal to re-send an invoice by email (FDS-007 §5 "Enviar por correo"). */
export function ResendInvoiceDialog({ open, onOpenChange, invoiceId, defaultEmail }: ResendInvoiceDialogProps) {
  const resendInvoice = useResendInvoice(invoiceId)

  const form = useForm<TResendInvoiceFormValues>({
    resolver: zodResolver(resendInvoiceSchema),
    defaultValues: { email: defaultEmail ?? '' },
  })

  useEffect(() => {
    if (open) form.reset({ email: defaultEmail ?? '' })
  }, [open, defaultEmail, form])

  const onSubmit = (values: TResendInvoiceFormValues) => {
    resendInvoice.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Reenviar factura"
      description="La factura se enviará como PDF adjunto al correo indicado."
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={resendInvoice.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={resendInvoice.isPending}>
            Enviar
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <TextField control={form.control} name="email" label="Correo electrónico" type="email" required />
        </form>
      </Form>
    </Modal>
  )
}
