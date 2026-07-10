import * as React from 'react'
import { useParams } from 'react-router'
import { GlassWater, Minus, Plus, ShoppingCart } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useCartStore } from '@/shared/store/cart.store'
import { formatCurrencyCOP } from '@/utils/currency'
import { useStorefrontProduct } from '@/modules/storefront/hooks'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: product, isLoading } = useStorefrontProduct(id)
  const addItem = useCartStore((state) => state.addItem)
  const [quantity, setQuantity] = React.useState(1)

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
        <Skeleton className="aspect-square w-full max-w-md" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <p className="text-sm text-muted-foreground">Este producto ya no está disponible.</p>
      </div>
    )
  }

  const outOfStock = product.stock <= 0

  return (
    <div className="mx-auto grid max-w-4xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-2">
      <div className="flex aspect-square items-center justify-center rounded-card bg-muted">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="size-full rounded-card object-cover" />
        ) : (
          <GlassWater className="size-20 text-muted-foreground" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{product.name}</h1>
          <p className="text-sm text-muted-foreground">{product.presentationName}</p>
        </div>

        <span className="text-3xl font-semibold text-foreground">
          {formatCurrencyCOP(product.price)}
        </span>

        {outOfStock ? (
          <Badge variant="danger" className="w-fit">
            Agotado
          </Badge>
        ) : (
          <Badge variant="success" className="w-fit">
            Disponible
          </Badge>
        )}

        {!outOfStock && (
          <>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                aria-label="Disminuir cantidad"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-8 text-center text-sm font-medium">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Aumentar cantidad"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              >
                <Plus className="size-4" />
              </Button>
            </div>

            <Button
              leftIcon={<ShoppingCart className="size-4" />}
              onClick={() =>
                addItem(
                  {
                    productId: product.id,
                    name: product.name,
                    imageUrl: product.imageUrl,
                    unitPrice: product.price,
                    ivaRate: product.ivaRate,
                    stock: product.stock,
                  },
                  quantity,
                )
              }
            >
              Agregar al carrito
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
