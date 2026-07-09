import { cn } from '@/lib/utils'
import type { ContentProps } from './Content.types'

/**
 * Standard page body: Filtros → Contenido → Paginación (FADS-004 §17).
 * Pairs with `PageHeader`, which owns the Título/Descripción/Acciones
 * block above it. Every module page renders through this same shell.
 */
export function Content({ filters, pagination, children, className }: ContentProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {filters && <div className="flex flex-wrap items-center gap-2">{filters}</div>}
      {children}
      {pagination}
    </div>
  )
}
