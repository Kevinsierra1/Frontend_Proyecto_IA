import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useFieldArray, useForm, useFormContext, useWatch } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Modal } from '@/shared/dialogs/Modal'
import { SelectField, TextareaField } from '@/shared/forms/fields'
import { useCreateSaleReturn } from '@/modules/sales/hooks'
import {
  SALE_RETURN_REASON_OPTIONS,
  saleReturnSchema,
  type TSaleReturnFormValues,
} from '@/modules/sales/schemas/sale-return.schema'
import type { ISale } from '@/modules/sales/types/sale.types'

export interface SaleReturnDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  sale: ISale
}

function SaleReturnLineRow({ index }: { index: number }) {
  const { control, setValue } = useFormContext<TSaleReturnFormValues>()
  const line = useWatch({ control, name: `lines.${index}` })

  if (!line) return null

  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2.5">
      <span className="min-w-0 flex-1 truncate text-sm text-foreground">{line.productName}</span>
      <span className="shrink-0 text-xs text-muted-foreground">Vendido: {line.maxQuantity}</span>
      <Input
        type="number"
        min={0}
        max={line.maxQuantity}
        inputMode="numeric"
        aria-label={`Cantidad a devolver de ${line.productName}`}
        className="h-9 w-20 shrink-0"
        value={line.quantity}
        onChange={(event) => {
          const parsed = Math.min(Math.max(Number(event.target.value) || 0, 0), line.maxQuantity)
          setValue(`lines.${index}.quantity`, parsed)
        }}
      />
    </div>
  )
}

/** Registrar devolución de productos asociada a una venta (FDS-006 §13). */
export function SaleReturnDialog({ open, onOpenChange, sale }: SaleReturnDialogProps) {
  const createReturn = useCreateSaleReturn()

  const form = useForm<TSaleReturnFormValues>({
    resolver: zodResolver(saleReturnSchema),
    defaultValues: { saleId: sale.id, lines: [], reason: '', notes: null },
  })

  const { fields } = useFieldArray({ control: form.control, name: 'lines' })
  const watchedLines = useWatch({ control: form.control, name: 'lines' }) ?? []
  const totalQuantity = watchedLines.reduce((sum, line) => sum + (line.quantity || 0), 0)

  useEffect(() => {
    if (open) {
      form.reset({
        saleId: sale.id,
        lines: sale.lines.map((line) => ({
          productId: line.productId,
          productName: line.productName,
          maxQuantity: line.quantity,
          quantity: 0,
        })),
        reason: '',
        notes: null,
      })
    }
  }, [open, sale, form])

  const onSubmit = (values: TSaleReturnFormValues) => {
    createReturn.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Registrar devolución"
      description={`Venta ${sale.number}`}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={createReturn.isPending}>
            Cancelar
          </Button>
          <Button
            disabled={totalQuantity === 0}
            loading={createReturn.isPending}
            onClick={form.handleSubmit(onSubmit)}
          >
            Registrar devolución
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-foreground">Productos</p>
            <div className="divide-y rounded-card border">
              {fields.map((field, index) => (
                <SaleReturnLineRow key={field.id} index={index} />
              ))}
            </div>
            {totalQuantity === 0 && (
              <p className="text-xs text-muted-foreground">Indica la cantidad a devolver de al menos un producto.</p>
            )}
          </div>

          <SelectField
            control={form.control}
            name="reason"
            label="Motivo"
            required
            options={SALE_RETURN_REASON_OPTIONS}
          />
          <TextareaField control={form.control} name="notes" label="Observaciones" rows={3} />
        </form>
      </Form>
    </Modal>
  )
}
