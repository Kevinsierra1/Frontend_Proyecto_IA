import { Package } from 'lucide-react'
import { Link } from 'react-router'

import { Card, CardContent } from '@/components/ui/card'
import { ProductStatusBadge } from '@/modules/products/components/ProductStatusBadge'
import type { IProductListItem } from '@/modules/products/types/product.types'
import { formatCurrencyCOP } from '@/utils/currency'

export interface ProductCardProps {
  product: IProductListItem
}

/** Mobile/responsive fallback for the products table. */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/catalog/products/${product.id}`}>
      <Card className="gap-3 py-4 transition-shadow duration-150 hover:shadow-dropdown">
        <CardContent className="flex gap-3 px-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
            <Package className="size-6" />
          </div>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.sku}</p>
              </div>
              <ProductStatusBadge status={product.status} />
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {product.categoryName} · {product.brandName}
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-semibold text-foreground">
                {formatCurrencyCOP(product.price)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
