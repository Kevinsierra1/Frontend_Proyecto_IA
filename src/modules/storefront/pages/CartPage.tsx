import { Link } from 'react-router'
import { GlassWater, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cartSubtotal, cartTaxes, cartTotal, useCartStore } from '@/shared/store/cart.store'
import { formatCurrencyCOP } from '@/utils/currency'

export function CartPage() {
  const items = useCartStore((state) => state.items)
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <ShoppingCart className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
        <p className="mt-4 text-sm text-muted-foreground">Tu carrito está vacío.</p>
        <Button asChild className="mt-6">
          <Link to="/tienda">Ver catálogo</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">Tu carrito</h1>

      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.productId} className="flex-row items-center gap-4 p-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-md bg-muted">
              {item.imageUrl ? (
                <img src={item.imageUrl} alt={item.name} className="size-full rounded-md object-cover" />
              ) : (
                <GlassWater className="size-6 text-muted-foreground" aria-hidden="true" />
              )}
            </div>

            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium text-foreground">{item.name}</p>
              <p className="text-sm text-muted-foreground">{formatCurrencyCOP(item.unitPrice)}</p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Disminuir cantidad"
                onClick={() => setQuantity(item.productId, item.quantity - 1)}
              >
                <Minus className="size-4" />
              </Button>
              <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Aumentar cantidad"
                disabled={item.quantity >= item.stock}
                onClick={() => setQuantity(item.productId, item.quantity + 1)}
              >
                <Plus className="size-4" />
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Quitar del carrito"
              onClick={() => removeItem(item.productId)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </Card>
        ))}
      </div>

      <Card className="gap-3 p-6">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatCurrencyCOP(cartSubtotal(items))}</span>
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>IVA</span>
          <span>{formatCurrencyCOP(cartTaxes(items))}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatCurrencyCOP(cartTotal(items))}</span>
        </div>

        <Button asChild fullWidth size="lg" className="mt-2">
          <Link to="/tienda/checkout">Continuar con el pago</Link>
        </Button>
      </Card>
    </div>
  )
}
