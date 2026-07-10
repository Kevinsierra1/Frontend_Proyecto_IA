import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Plus, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { ConfirmDialog } from '@/shared/dialogs'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { NumberField, TextField } from '@/shared/forms/fields'
import { useCreatePresentation, useProductPresentations, useRemovePresentation } from '@/modules/products/hooks'
import {
  PRESENTATION_FORM_DEFAULT_VALUES,
  presentationSchema,
  type TPresentationFormValues,
} from '@/modules/products/schemas/presentation.schema'
import type { IPresentation } from '@/modules/products/types/product.types'

export interface PresentationsManagerProps {
  productId: string
}

export function PresentationsManager({ productId }: PresentationsManagerProps) {
  const { data: presentations = [], isLoading } = useProductPresentations(productId)
  const createPresentation = useCreatePresentation(productId)
  const removePresentation = useRemovePresentation(productId)
  const [presentationToRemove, setPresentationToRemove] = React.useState<IPresentation | null>(null)

  const form = useForm<TPresentationFormValues>({
    resolver: zodResolver(presentationSchema),
    defaultValues: PRESENTATION_FORM_DEFAULT_VALUES,
  })

  const onSubmit = (values: TPresentationFormValues) => {
    createPresentation.mutate(values, { onSuccess: () => form.reset(PRESENTATION_FORM_DEFAULT_VALUES) })
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 gap-3 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end"
        >
          <TextField control={form.control} name="name" label="Nombre" placeholder="Botella 750ml" required />
          <NumberField control={form.control} name="volumeMilliliters" label="Volumen (ml)" required min={1} />
          <NumberField control={form.control} name="equivalentUnits" label="Unidades equivalentes" required min={1} />
          <Button type="submit" leftIcon={<Plus className="size-4" />} loading={createPresentation.isPending}>
            Agregar
          </Button>
        </form>
      </Form>

      {!isLoading && presentations.length === 0 ? (
        <EmptyState title="Este producto aún no tiene presentaciones registradas." />
      ) : (
        <div className="divide-y rounded-card border">
          {presentations.map((presentation) => (
            <div key={presentation.id} className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-foreground">{presentation.name}</p>
                <p className="text-xs text-muted-foreground">
                  {presentation.volumeMilliliters} ml · {presentation.equivalentUnits} unidades equivalentes
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-destructive hover:text-destructive"
                aria-label="Eliminar presentación"
                onClick={() => setPresentationToRemove(presentation)}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(presentationToRemove)}
        onOpenChange={(open) => !open && setPresentationToRemove(null)}
        title={`¿Eliminar la presentación "${presentationToRemove?.name}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        loading={removePresentation.isPending}
        onConfirm={() => {
          if (!presentationToRemove) return
          removePresentation.mutate(presentationToRemove.id, { onSuccess: () => setPresentationToRemove(null) })
        }}
      />
    </div>
  )
}
