import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Modal } from '@/shared/dialogs/Modal'
import { Combobox } from '@/shared/inputs/Combobox'
import { RadioGroupField, SelectField, TextareaField } from '@/shared/forms/fields'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ADJUSTMENT_FORM_DEFAULT_VALUES,
  ADJUSTMENT_REASON_OPTIONS,
  adjustmentSchema,
  type TAdjustmentFormValues,
} from '@/modules/inventory/schemas/adjustment.schema'
import { useCreateAdjustment, useLotOptions, useProductOptions } from '@/modules/inventory/hooks'
import { EAdjustmentType } from '@/modules/inventory/types/inventory.types'

export interface AdjustmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Pre-selects a product, e.g. when opened from the Existencias table's "Ajustar" action. */
  initialProductId?: string
}

/** Ajuste de inventario form with a live impact preview before confirming (FDS-004 §8). */
export function AdjustmentDialog({ open, onOpenChange, initialProductId }: AdjustmentDialogProps) {
  const [productSearch, setProductSearch] = React.useState('')
  const { data: productOptions = [], isLoading: loadingProducts } = useProductOptions(productSearch)
  const createAdjustment = useCreateAdjustment()

  const form = useForm<TAdjustmentFormValues>({
    resolver: zodResolver(adjustmentSchema),
    defaultValues: { ...ADJUSTMENT_FORM_DEFAULT_VALUES, productId: initialProductId ?? '' },
  })

  const productId = useWatch({ control: form.control, name: 'productId' })
  const type = useWatch({ control: form.control, name: 'type' })
  const quantity = useWatch({ control: form.control, name: 'quantity' })

  const { data: lotOptions = [] } = useLotOptions(productId || null)
  const selectedProduct = productOptions.find((option) => option.id === productId)

  React.useEffect(() => {
    if (!open) {
      form.reset({ ...ADJUSTMENT_FORM_DEFAULT_VALUES, productId: initialProductId ?? '' })
      setProductSearch('')
    }
  }, [open, initialProductId, form])

  const currentStock = selectedProduct?.currentStock ?? 0
  const delta = type === EAdjustmentType.INCREASE ? quantity : -quantity
  const newStock = Math.max(0, currentStock + (Number.isFinite(delta) ? delta : 0))

  const onSubmit = (values: TAdjustmentFormValues) => {
    createAdjustment.mutate(values, { onSuccess: () => onOpenChange(false) })
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Nuevo ajuste de inventario"
      description="Selecciona el producto y registra el motivo del ajuste."
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={createAdjustment.isPending}>
            Cancelar
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)} loading={createAdjustment.isPending}>
            Confirmar ajuste
          </Button>
        </>
      }
    >
      <Form {...form}>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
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
                    options={productOptions.map((option) => ({
                      value: option.id,
                      label: `${option.name} (${option.sku})`,
                    }))}
                    value={field.value || null}
                    onChange={(value) => field.onChange(value ?? '')}
                    onSearchChange={setProductSearch}
                    loading={loadingProducts}
                    placeholder="Busca un producto"
                    searchPlaceholder="Buscar por nombre o SKU..."
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {selectedProduct?.tracksLots && (
            <FormField
              control={form.control}
              name="lotId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Lote</FormLabel>
                  <Select value={field.value ?? ''} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Selecciona un lote" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {lotOptions.map((lot) => (
                        <SelectItem key={lot.id} value={lot.id}>
                          {lot.code}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <RadioGroupField
            control={form.control}
            name="type"
            label="Tipo de ajuste"
            orientation="horizontal"
            options={[
              { value: EAdjustmentType.INCREASE, label: 'Incrementar' },
              { value: EAdjustmentType.DECREASE, label: 'Disminuir' },
            ]}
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

          <SelectField
            control={form.control}
            name="reason"
            label="Motivo"
            required
            options={ADJUSTMENT_REASON_OPTIONS}
          />

          <TextareaField control={form.control} name="notes" label="Observaciones" rows={3} />

          {selectedProduct && (
            <div className="flex items-center justify-between rounded-input border bg-muted/40 px-4 py-3 text-sm">
              <span className="text-muted-foreground">Impacto del ajuste</span>
              <div className="flex items-center gap-2 font-medium text-foreground">
                <span>{currentStock}</span>
                <ArrowRight className="size-3.5 text-muted-foreground" />
                <span className={newStock < currentStock ? 'text-warning' : 'text-success'}>{newStock}</span>
              </div>
            </div>
          )}
        </form>
      </Form>
    </Modal>
  )
}
