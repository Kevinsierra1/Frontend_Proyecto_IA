import * as React from 'react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { Minus, Plus, RotateCcw, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { ImageViewerProps } from './ImageViewer.types'

const ZOOM_STEPS = [1, 1.5, 2, 3, 4]

/** Fullscreen image viewer with zoom controls (CDS-001: ImageViewer). */
export function ImageViewer({ open, onOpenChange, src, alt, className }: ImageViewerProps) {
  const [zoomIndex, setZoomIndex] = React.useState(0)
  const zoom = ZOOM_STEPS[zoomIndex] ?? 1

  React.useEffect(() => {
    if (!open) setZoomIndex(0)
  }, [open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className={cn(
          'flex h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-none flex-col gap-0 border-none bg-black/95 p-0',
          className,
        )}
      >
        <VisuallyHidden>
          <DialogTitle>{alt}</DialogTitle>
        </VisuallyHidden>

        <div className="flex items-center justify-end gap-1 p-3">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => setZoomIndex((index) => Math.max(0, index - 1))}
            disabled={zoomIndex === 0}
            aria-label="Alejar"
          >
            <Minus className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => setZoomIndex((index) => Math.min(ZOOM_STEPS.length - 1, index + 1))}
            disabled={zoomIndex === ZOOM_STEPS.length - 1}
            aria-label="Acercar"
          >
            <Plus className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => setZoomIndex(0)}
            disabled={zoomIndex === 0}
            aria-label="Restablecer zoom"
          >
            <RotateCcw className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-white/10 hover:text-white"
            onClick={() => onOpenChange(false)}
            aria-label="Cerrar"
          >
            <X className="size-4" />
          </Button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto p-4">
          <img
            src={src}
            alt={alt}
            style={{ transform: `scale(${zoom})` }}
            className="max-h-full max-w-full object-contain transition-transform duration-200"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
