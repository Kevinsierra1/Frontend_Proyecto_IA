import { Loader2 } from 'lucide-react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import type { ModalProps, TModalSize } from './Modal.types'

const SIZE_CLASSES: Record<TModalSize, string> = {
  sm: 'sm:max-w-sm',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
  full: 'sm:max-w-[calc(100vw-2rem)] h-[calc(100vh-2rem)]',
}

/**
 * The single Modal implementation for the whole ERP (CDS-001: "No crear
 * modales diferentes"). Every dialog — forms, details, confirmations that
 * need more than a yes/no — should render through this component instead
 * of composing `Dialog` primitives directly.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  footer,
  size = 'md',
  closeOnOverlay = true,
  closeOnEscape = true,
  loading = false,
  children,
  className,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(SIZE_CLASSES[size], 'flex flex-col gap-4', className)}
        onInteractOutside={(event) => {
          if (!closeOnOverlay) event.preventDefault()
        }}
        onEscapeKeyDown={(event) => {
          if (!closeOnEscape) event.preventDefault()
        }}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <div className={cn('relative', size === 'full' && 'flex-1 overflow-y-auto')}>
          {children}
          {loading && (
            <div
              aria-busy="true"
              className="absolute inset-0 flex items-center justify-center rounded-md bg-card/70 backdrop-blur-[1px]"
            >
              <Loader2 className="size-6 animate-spin text-muted-foreground" />
            </div>
          )}
        </div>

        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  )
}
