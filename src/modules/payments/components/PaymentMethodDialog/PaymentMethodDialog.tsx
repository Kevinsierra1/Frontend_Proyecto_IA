import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Modal } from '@/shared/dialogs/Modal'
import { PercentageField, SelectField, SwitchField, TextField } from '@/shared/forms/fields'
import { PAYMENT_METHOD_TYPE_OPTIONS } from '@/modules/payments/constants/payments.constants'
import { useCreatePaymentMethod, useUpdatePaymentMethod } from '@/modules/payments/hooks'
import {
  PAYMENT_METHOD_FORM_DEFAULT_VALUES,
  paymentMethodSchema,
  type TPaymentMethodFormValues,
} from '@/modules/payments/schemas/payment-method.schema'
import type { IPaymentMethodConfig } from '@/modules/payments/types/payment-method.types'

export interface PaymentMethodDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  method: IPaymentMethodConfig | null
}

/** Create/Edit modal for a POS payment method configuration. */
export function PaymentMethodDialog({ open, onOpenChange, method }: PaymentMethodDialogProps) {
  const isEditMode = Boolean(method)
  const createMethod = useCreatePaymentMethod()
  const updateMethod = useUpdatePaymentMethod(method?.id ?? '')
  const mutation = isEditMode ? updateMethod : createMethod

  const form = useForm<TPaymentMethodFormValues>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: PAYMENT_METHOD_FORM_DEFAULT_VALUES,
  })

  useEffect(() => {
    if (open) {
      form.reset(
        method
          ? { name: method.name, type: method.type, enabled: method.enabled, fee: method.fee }
          : PAYMENT_METHOD_FORM_DEFAULT_VALUES,
      )
    }
  }, [open, method, form])

  const onSubmit = (values: TPaymentMethodFormValues) => {
    mutation.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEditMode ? 'Editar método de pago' : 'Nuevo método de pago'}
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={mutation.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={mutation.isPending}>
            {isEditMode ? 'Guardar cambios' : 'Crear método'}
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <TextField control={form.control} name="name" label="Nombre" placeholder="Efectivo" required />
          <SelectField control={form.control} name="type" label="Tipo" options={PAYMENT_METHOD_TYPE_OPTIONS} required />
          <PercentageField control={form.control} name="fee" label="Comisión" helperText="Déjalo vacío si no aplica." />
          <SwitchField control={form.control} name="enabled" label="Habilitado en el POS" />
        </form>
      </Form>
    </Modal>
  )
}
