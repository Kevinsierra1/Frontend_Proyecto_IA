import {
  Drawer as DrawerPrimitive,
  DrawerContent as DrawerPrimitiveContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { useMediaQuery } from '@/shared/hooks'
import { cn } from '@/lib/utils'
import type { DrawerProps } from './Drawer.types'

/**
 * The single Drawer implementation for the whole ERP. Renders as a side
 * panel on desktop/laptop and as a bottom sheet on mobile/tablet, per
 * CDS-001 (Desktop: Lateral · Mobile: Bottom Sheet) — callers use one API
 * regardless of viewport.
 */
export function Drawer({ open, onOpenChange, title, description, footer, side = 'right', children, className }: DrawerProps) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  if (isDesktop) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent side={side} className={cn('flex flex-col gap-0', className)}>
          <SheetHeader>
            <SheetTitle>{title}</SheetTitle>
            {description && <SheetDescription>{description}</SheetDescription>}
          </SheetHeader>
          <div className="flex-1 overflow-y-auto px-4">{children}</div>
          {footer && <SheetFooter>{footer}</SheetFooter>}
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <DrawerPrimitive open={open} onOpenChange={onOpenChange}>
      <DrawerPrimitiveContent className={cn('max-h-[85vh]', className)}>
        <DrawerHeader className="text-left">
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        <div className="flex-1 overflow-y-auto px-4">{children}</div>
        {footer && <DrawerFooter>{footer}</DrawerFooter>}
      </DrawerPrimitiveContent>
    </DrawerPrimitive>
  )
}
