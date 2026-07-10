import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export interface ICartItem {
  productId: string
  name: string
  imageUrl: string | null
  unitPrice: number
  ivaRate: number
  stock: number
  quantity: number
}

interface CartState {
  items: ICartItem[]
  addItem: (item: Omit<ICartItem, 'quantity'>, quantity?: number) => void
  removeItem: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  clear: () => void
}

/**
 * 100% client-side — the backend has no concept of a cart. It only becomes a real Sale the moment
 * `PlaceOrder` is called at checkout. Persisted to localStorage so it survives a page reload while
 * the customer is still deciding whether to log in.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity = 1) => {
        const existing = get().items.find((i) => i.productId === item.productId)
        if (existing) {
          const nextQuantity = Math.min(existing.quantity + quantity, existing.stock)
          set({
            items: get().items.map((i) =>
              i.productId === item.productId ? { ...i, quantity: nextQuantity } : i,
            ),
          })
          return
        }
        set({ items: [...get().items, { ...item, quantity: Math.min(quantity, item.stock) }] })
      },
      removeItem: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      setQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId ? { ...i, quantity: Math.min(quantity, i.stock) } : i,
          ),
        })
      },
      clear: () => set({ items: [] }),
    }),
    {
      name: 'smartliquor-storefront-cart',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)

export function cartItemCount(items: ICartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function cartSubtotal(items: ICartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
}

export function cartTaxes(items: ICartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.quantity * (item.ivaRate / 100), 0)
}

export function cartTotal(items: ICartItem[]): number {
  return cartSubtotal(items) + cartTaxes(items)
}
