import * as React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { ImageOff, Plus, Star, Trash2 } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { ConfirmDialog } from '@/shared/dialogs'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { NumberField, TextField } from '@/shared/forms/fields'
import {
  useCreateProductImage,
  useMarkImageAsPrimary,
  useProductImages,
  useRemoveProductImage,
} from '@/modules/products/hooks'
import {
  PRODUCT_IMAGE_FORM_DEFAULT_VALUES,
  productImageSchema,
  type TProductImageFormValues,
} from '@/modules/products/schemas/product-image.schema'
import type { IProductImage } from '@/modules/products/types/product.types'

export interface ProductImagesManagerProps {
  productId: string
}

export function ProductImagesManager({ productId }: ProductImagesManagerProps) {
  const { data: images = [], isLoading } = useProductImages(productId)
  const createImage = useCreateProductImage(productId)
  const removeImage = useRemoveProductImage(productId)
  const markAsPrimary = useMarkImageAsPrimary(productId)
  const [imageToRemove, setImageToRemove] = React.useState<IProductImage | null>(null)

  const form = useForm<TProductImageFormValues>({
    resolver: zodResolver(productImageSchema),
    defaultValues: PRODUCT_IMAGE_FORM_DEFAULT_VALUES,
  })

  const onSubmit = (values: TProductImageFormValues) => {
    createImage.mutate(values, { onSuccess: () => form.reset(PRODUCT_IMAGE_FORM_DEFAULT_VALUES) })
  }

  return (
    <div className="space-y-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="grid grid-cols-1 gap-3 sm:grid-cols-[3fr_1fr_auto] sm:items-end"
        >
          <TextField control={form.control} name="url" label="URL de la foto" placeholder="https://…" required />
          <NumberField control={form.control} name="displayOrder" label="Orden" min={0} />
          <Button type="submit" leftIcon={<Plus className="size-4" />} loading={createImage.isPending}>
            Agregar
          </Button>
        </form>
      </Form>

      {!isLoading && images.length === 0 ? (
        <EmptyState title="Este producto aún no tiene fotos registradas." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((image) => (
            <div key={image.id} className="space-y-2 rounded-card border p-2">
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-md bg-muted">
                <ProductImageThumbnail url={image.url} />
              </div>
              <div className="flex items-center justify-between gap-1">
                {image.isPrimary ? (
                  <Badge variant="success" className="gap-1">
                    <Star className="size-3 fill-current" /> Principal
                  </Badge>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs"
                    onClick={() => markAsPrimary.mutate(image.id)}
                    loading={markAsPrimary.isPending}
                  >
                    Hacer principal
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7 text-destructive hover:text-destructive"
                  aria-label="Eliminar foto"
                  onClick={() => setImageToRemove(image)}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(imageToRemove)}
        onOpenChange={(open) => !open && setImageToRemove(null)}
        title="¿Eliminar esta foto?"
        description="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        loading={removeImage.isPending}
        onConfirm={() => {
          if (!imageToRemove) return
          removeImage.mutate(imageToRemove.id, { onSuccess: () => setImageToRemove(null) })
        }}
      />
    </div>
  )
}

function ProductImageThumbnail({ url }: { url: string }) {
  const [failed, setFailed] = React.useState(false)

  if (failed) {
    return <ImageOff className="size-8 text-muted-foreground" aria-label="No se pudo cargar la imagen" />
  }

  return (
    <img
      src={url}
      alt="Foto del producto"
      className="size-full object-cover"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
