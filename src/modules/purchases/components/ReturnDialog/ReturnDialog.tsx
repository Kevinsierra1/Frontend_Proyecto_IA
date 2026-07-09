import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Modal } from '@/shared/dialogs/Modal'
import { Combobox } from '@/shared/inputs/Combobox'
import { SelectField, TextareaField } from '@/shared/forms/fields'
import {
  RETURN_FORM_DEFAULT_VALUES,
  RETURN_REASON_OPTIONS,
  returnSchema,
  type TReturnFormValues,
} from '@/modules/purchases/schemas/return.schema'
import { useApprovedOrderOptions, useCreateReturn, useOrder } from '@/modules/purchases/hooks'

export interface ReturnDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/** Registrar devolución al proveedor asociada a una orden (FDS-005 §8). */
export function ReturnDialog({ open, onOpenChange }: ReturnDialogProps) {
  const { data: orderOptions = [] } = useApprovedOrderOptions()
  const createReturn = useCreateReturn()

  const form = useForm<TReturnFormValues>({
    resolver: zodResolver(returnSchema),
    defaultValues: RETURN_FORM_DEFAULT_VALUES,
  })

  const orderId = form.watch('orderId')
  const { data: order } = useOrder(orderId || undefined)

  React.useEffect(() => {
    if (!open) form.reset(RETURN_FORM_DEFAULT_VALUES)
  }, [open, form])

  const onSubmit = (values: TReturnFormValues) => {
    createReturn.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Nueva devolución"
      description="Registra una devolución de mercancía al proveedor."
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={createReturn.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={createReturn.isPending}>
            Registrar devolución
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <FormField
            control={form.control}
            name="orderId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Orden relacionada <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Combobox
                    options={orderOptions.map((option) => ({
                      value: option.id,
                      label: `${option.number} · ${option.supplierName}`,
                    }))}
                    value={field.value || null}
                    onChange={(value) => {
                      field.onChange(value ?? '')
                      form.setValue('productId', '')
                    }}
                    placeholder="Selecciona una orden"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="productId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Producto <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Combobox
                    options={(order?.items ?? []).map((item) => ({
                      value: item.productId,
                      label: item.productName,
                    }))}
                    value={field.value || null}
                    onChange={(value) => field.onChange(value ?? '')}
                    disabled={!orderId}
                    placeholder={orderId ? 'Selecciona un producto' : 'Primero selecciona una orden'}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="quantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cantidad</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={field.value}
                    onChange={(event) => field.onChange(Number(event.target.value) || 0)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <SelectField control={form.control} name="reason" label="Motivo" required options={RETURN_REASON_OPTIONS} />
          <TextareaField control={form.control} name="notes" label="Observaciones" rows={3} />
        </form>
      </Form>
    </Modal>
  )
}
