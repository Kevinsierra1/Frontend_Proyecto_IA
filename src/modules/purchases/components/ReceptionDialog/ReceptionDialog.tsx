import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Modal } from '@/shared/dialogs/Modal'
import { Combobox } from '@/shared/inputs/Combobox'
import { DatePicker } from '@/shared/inputs/DatePicker'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { receptionSchema, type TReceptionFormValues } from '@/modules/purchases/schemas/reception.schema'
import { useApprovedOrderOptions, useCreateReception, useOrder } from '@/modules/purchases/hooks'

export interface ReceptionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  initialOrderId?: string
}

/** Registrar recepción de mercancía desde una orden aprobada (FDS-005 §6). */
export function ReceptionDialog({ open, onOpenChange, initialOrderId }: ReceptionDialogProps) {
  const { data: orderOptions = [] } = useApprovedOrderOptions()
  const createReception = useCreateReception()

  const form = useForm<TReceptionFormValues>({
    resolver: zodResolver(receptionSchema),
    defaultValues: { orderId: initialOrderId ?? '', lines: [] },
  })

  const { fields, replace } = useFieldArray({ control: form.control, name: 'lines' })
  const orderId = form.watch('orderId')
  const { data: order } = useOrder(orderId || undefined)

  React.useEffect(() => {
    if (!order) return
    replace(
      order.items.map((item) => ({
        productId: item.productId,
        productName: item.productName,
        expectedQty: item.quantity,
        receivedQty: item.quantity,
        lotCode: null,
        expirationDate: null,
        notes: null,
      })),
    )
  }, [order, replace])

  React.useEffect(() => {
    if (!open) {
      form.reset({ orderId: initialOrderId ?? '', lines: [] })
    }
  }, [open, initialOrderId, form])

  const onSubmit = (values: TReceptionFormValues) => {
    createReception.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Registrar recepción"
      description="Selecciona la orden aprobada y confirma las cantidades recibidas."
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={createReception.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={createReception.isPending}>
            Confirmar recepción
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
                  Orden de compra <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Combobox
                    options={orderOptions.map((option) => ({
                      value: option.id,
                      label: `${option.number} · ${option.supplierName}`,
                    }))}
                    value={field.value || null}
                    onChange={(value) => field.onChange(value ?? '')}
                    disabled={Boolean(initialOrderId)}
                    placeholder="Selecciona una orden aprobada"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {fields.length === 0 ? (
            <EmptyState title="Selecciona una orden para ver sus productos." />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Producto</TableHead>
                  <TableHead>Esperada</TableHead>
                  <TableHead>Recibida</TableHead>
                  <TableHead>Lote</TableHead>
                  <TableHead>Vencimiento</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fields.map((line, index) => (
                  <TableRow key={line.id}>
                    <TableCell className="font-medium text-foreground">{line.productName}</TableCell>
                    <TableCell>{line.expectedQty}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        className="w-20"
                        value={form.watch(`lines.${index}.receivedQty`)}
                        onChange={(event) =>
                          form.setValue(`lines.${index}.receivedQty`, Number(event.target.value) || 0)
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        className="w-28"
                        placeholder="Opcional"
                        value={form.watch(`lines.${index}.lotCode`) ?? ''}
                        onChange={(event) => form.setValue(`lines.${index}.lotCode`, event.target.value || null)}
                      />
                    </TableCell>
                    <TableCell>
                      <DatePicker
                        value={form.watch(`lines.${index}.expirationDate`)}
                        onChange={(date) => form.setValue(`lines.${index}.expirationDate`, date)}
                        className="w-40"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </form>
      </Form>
    </Modal>
  )
}
