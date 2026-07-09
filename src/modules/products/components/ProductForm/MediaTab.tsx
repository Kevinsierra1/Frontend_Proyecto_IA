import { type Control, useController } from 'react-hook-form'

import { ProductGallery } from '@/modules/products/components/ProductGallery'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'

export interface MediaTabProps {
  control: Control<TProductFormValues>
}

/** Tab 5 — Multimedia (FDS-003 §6): imagen principal + galería reordenable. */
export function MediaTab({ control }: MediaTabProps) {
  const mainImage = useController({ control, name: 'mainImageUrl' })
  const gallery = useController({ control, name: 'gallery' })

  return (
    <ProductGallery
      mainImageUrl={mainImage.field.value}
      onMainImageChange={mainImage.field.onChange}
      gallery={gallery.field.value}
      onGalleryChange={gallery.field.onChange}
    />
  )
}
