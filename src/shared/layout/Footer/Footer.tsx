import { cn } from '@/lib/utils'
import type { FooterProps } from './Footer.types'

const APP_VERSION = 'v1.0.0'

/** Minimal application footer for the DashboardLayout. */
export function Footer({ actions, className }: FooterProps) {
  return (
    <footer
      className={cn(
        'flex flex-col items-center justify-between gap-2 border-t px-6 py-4 text-xs text-muted-foreground sm:flex-row',
        className,
      )}
    >
      <p>© {new Date().getFullYear()} SmartLiquor ERP · {APP_VERSION}</p>
      {actions}
    </footer>
  )
}
