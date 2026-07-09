import * as React from 'react'
import { ArrowLeft, ArrowRight, ImagePlus, Star, Trash2, ZoomIn } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { ImageViewer } from '@/shared/components/feedback/ImageViewer'
import type { IProductGalleryImage } from '@/modules/products/types/product.types'
import { cn } from '@/lib/utils'

export interface ProductGalleryProps {
  mainImageUrl: string | null
  onMainImageChange: (url: string | null) => void
  gallery: IProductGalleryImage[]
  onGalleryChange: (gallery: IProductGalleryImage[]) => void
  disabled?: boolean
}

function reorder(images: IProductGalleryImage[], from: number, to: number): IProductGalleryImage[] {
  const next = [...images]
  const [moved] = next.splice(from, 1)
  if (!moved) return images
  next.splice(to, 0, moved)
  return next.map((image, index) => ({ ...image, position: index }))
}

/**
 * Multimedia tab: main image + reorderable gallery (FDS-003 §6 Tab 5).
 * There is no upload backend yet, so picked files are turned into local
 * object URLs — swap `handleFiles` for a real upload call once one exists.
 */
export function ProductGallery({
  mainImageUrl,
  onMainImageChange,
  gallery,
  onGalleryChange,
  disabled,
}: ProductGalleryProps) {
  const mainInputRef = React.useRef<HTMLInputElement>(null)
  const galleryInputRef = React.useRef<HTMLInputElement>(null)
  const [viewerSrc, setViewerSrc] = React.useState<string | null>(null)

  const handleGalleryFiles = (files: FileList | null) => {
    if (!files) return
    const additions: IProductGalleryImage[] = Array.from(files).map((file, index) => ({
      id: `${Date.now()}-${index}`,
      url: URL.createObjectURL(file),
      position: gallery.length + index,
    }))
    onGalleryChange([...gallery, ...additions])
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium text-foreground">Imagen principal</p>
        <div
          className={cn(
            'flex size-36 items-center justify-center overflow-hidden rounded-card border-2 border-dashed bg-muted/30',
            !disabled && 'cursor-pointer hover:bg-muted/50',
          )}
          onClick={() => !disabled && mainInputRef.current?.click()}
        >
          {mainImageUrl ? (
            <img src={mainImageUrl} alt="Imagen principal" className="size-full object-cover" />
          ) : (
            <ImagePlus className="size-6 text-muted-foreground" />
          )}
        </div>
        <input
          ref={mainInputRef}
          type="file"
          accept="image/*"
          disabled={disabled}
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) onMainImageChange(URL.createObjectURL(file))
            event.target.value = ''
          }}
        />
        {mainImageUrl && (
          <Button
            variant="ghost"
            size="sm"
            className="mt-1 text-destructive hover:text-destructive"
            onClick={() => onMainImageChange(null)}
            disabled={disabled}
          >
            Quitar imagen principal
          </Button>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">Galería</p>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<ImagePlus className="size-3.5" />}
            onClick={() => galleryInputRef.current?.click()}
            disabled={disabled}
          >
            Agregar imágenes
          </Button>
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            multiple
            disabled={disabled}
            className="sr-only"
            onChange={(event) => {
              handleGalleryFiles(event.target.files)
              event.target.value = ''
            }}
          />
        </div>

        {gallery.length === 0 ? (
          <p className="rounded-card border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
            Aún no hay imágenes en la galería.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {gallery.map((image, index) => (
              <div key={image.id} className="group relative overflow-hidden rounded-input border">
                <img src={image.url} alt="" className="aspect-square w-full object-cover" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="rounded-full bg-white/90 p-1.5 text-foreground hover:bg-white disabled:opacity-40"
                      onClick={() => setViewerSrc(image.url)}
                      aria-label="Ver imagen"
                    >
                      <ZoomIn className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-white/90 p-1.5 text-foreground hover:bg-white disabled:opacity-40"
                      onClick={() => onMainImageChange(image.url)}
                      aria-label="Marcar como principal"
                      disabled={disabled}
                    >
                      <Star className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-white/90 p-1.5 text-destructive hover:bg-white disabled:opacity-40"
                      onClick={() => onGalleryChange(gallery.filter((item) => item.id !== image.id))}
                      aria-label="Eliminar imagen"
                      disabled={disabled}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="rounded-full bg-white/90 p-1.5 text-foreground hover:bg-white disabled:opacity-30"
                      onClick={() => onGalleryChange(reorder(gallery, index, index - 1))}
                      disabled={disabled || index === 0}
                      aria-label="Mover a la izquierda"
                    >
                      <ArrowLeft className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-white/90 p-1.5 text-foreground hover:bg-white disabled:opacity-30"
                      onClick={() => onGalleryChange(reorder(gallery, index, index + 1))}
                      disabled={disabled || index === gallery.length - 1}
                      aria-label="Mover a la derecha"
                    >
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ImageViewer
        open={Boolean(viewerSrc)}
        onOpenChange={(open) => !open && setViewerSrc(null)}
        src={viewerSrc ?? ''}
        alt="Imagen de la galería"
      />
    </div>
  )
}
