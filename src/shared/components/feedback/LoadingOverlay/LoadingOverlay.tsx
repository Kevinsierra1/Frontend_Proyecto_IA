import { Loader2 } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { LoadingOverlayProps } from './LoadingOverlay.types'

/**
 * Blocking overlay reserved for critical operations (cerrar caja, anular
 * venta, procesos que no deben interrumpirse). Everyday loading uses
 * Skeletons instead — this is the deliberate exception to "no
 * full-screen spinners" from FADS-002.
 */
export function LoadingOverlay({ show, message, fullScreen = true, className }: LoadingOverlayProps) {
  if (!show) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'z-[100] flex flex-col items-center justify-center gap-3 bg-background/80 backdrop-blur-sm',
        fullScreen ? 'fixed inset-0' : 'absolute inset-0',
        className,
      )}
    >
      <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
      {message && <p className="text-sm font-medium text-foreground">{message}</p>}
    </div>
  )
}
