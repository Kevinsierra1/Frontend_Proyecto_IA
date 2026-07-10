import { Link } from 'react-router'
import { GlassWater, ShoppingCart } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCartStore } from '@/shared/store/cart.store'
import { formatCurrencyCOP } from '@/utils/currency'
import type { IStorefrontProduct } from '@/modules/storefront/types/storefront.types'

interface ProductCardProps {
  product: IStorefrontProduct
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const outOfStock = product.stock <= 0

  return (
    <Card className="gap-3 overflow-hidden py-0">
      <Link to={`/tienda/productos/${product.id}`} className="block">
        <div className="flex aspect-square items-center justify-center bg-muted">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="size-full object-cover" />
          ) : (
            <GlassWater className="size-12 text-muted-foreground" aria-hidden="true" />
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-2 px-4 pb-4">
        <Link to={`/tienda/productos/${product.id}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-foreground hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted-foreground">{product.presentationName}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-base font-semibold text-foreground">
            {formatCurrencyCOP(product.price)}
          </span>
          {outOfStock ? (
            <Badge variant="danger">Agotado</Badge>
          ) : (
            <Button
              size="icon"
              variant="secondary"
              aria-label="Agregar al carrito"
              onClick={() =>
                addItem({
                  productId: product.id,
                  name: product.name,
                  imageUrl: product.imageUrl,
                  unitPrice: product.price,
                  ivaRate: product.ivaRate,
                  stock: product.stock,
                })
              }
            >
              <ShoppingCart className="size-4" />
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
