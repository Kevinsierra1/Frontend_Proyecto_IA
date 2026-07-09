import { Package, PackageSearch } from 'lucide-react'

import { Skeleton } from '@/components/ui/skeleton'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import type { IPOSProduct } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { cn } from '@/lib/utils'

export interface ProductGridProps {
  products: IPOSProduct[]
  loading?: boolean
  /** Index of the keyboard-highlighted card, for arrow-key navigation (FDS-006 §4). */
  activeIndex?: number
  onSelect: (product: IPOSProduct) => void
  className?: string
}

/**
 * Search-result grid for the POS (FDS-006 §5). Each card shows image, name,
 * presentation, price and available stock; clicking (or Enter on the
 * keyboard-active card) adds the product to the cart.
 */
export function ProductGrid({ products, loading, activeIndex, onSelect, className }: ProductGridProps) {
  if (loading) {
    return (
      <div className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4', className)}>
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[4/5] rounded-card" />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<PackageSearch className="size-6" />}
        title="Sin resultados"
        description="Busca por nombre, SKU, código de barras o referencia interna."
        className={className}
      />
    )
  }

  return (
    <div className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4', className)}>
      {products.map((product, index) => {
        const outOfStock = product.stock <= 0

        return (
          <button
            key={product.id}
            type="button"
            disabled={outOfStock}
            onClick={() => onSelect(product)}
            className={cn(
              'flex flex-col overflow-hidden rounded-card border bg-card text-left shadow-card transition-all duration-150',
              'hover:-translate-y-0.5 hover:shadow-dropdown disabled:pointer-events-none disabled:opacity-50',
              'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background outline-none',
              activeIndex === index && 'ring-2 ring-ring',
            )}
          >
            <div className="flex aspect-square items-center justify-center bg-muted">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} className="size-full object-cover" />
              ) : (
                <Package className="size-8 text-muted-foreground" aria-hidden="true" />
              )}
            </div>
            <div className="flex flex-1 flex-col gap-0.5 p-2.5">
              <p className="line-clamp-2 text-xs font-medium text-foreground">{product.name}</p>
              <p className="truncate text-[11px] text-muted-foreground">{product.presentationName}</p>
              <div className="mt-auto flex items-center justify-between pt-1.5">
                <span className="text-sm font-semibold text-foreground">
                  {formatCurrencyCOP(product.price)}
                </span>
                <span className={cn('text-[11px]', outOfStock ? 'font-medium text-destructive' : 'text-muted-foreground')}>
                  {outOfStock ? 'Agotado' : `Stock: ${product.stock}`}
                </span>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
