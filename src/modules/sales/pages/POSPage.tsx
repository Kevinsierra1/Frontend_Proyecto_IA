import { Clock3, ShoppingCart, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { useEffect, useRef, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Modal } from '@/shared/dialogs/Modal'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { useDebounce } from '@/shared/hooks'
import { notify } from '@/shared/utils/notify'
import {
  BarcodeInput,
  CartItem,
  CustomerSelector,
  PaymentPanel,
  ProductGrid,
  ReceiptPreview,
  SaleSummary,
} from '@/modules/sales/components'
import { useCheckout, usePOSProducts, useSuspendedSales, useSuspendSale, useDeleteSuspendedSale } from '@/modules/sales/hooks'
import { createEmptyPayment } from '@/modules/sales/schemas/checkout.schema'
import type {
  ICartLine,
  ICheckoutPayload,
  ICustomerOption,
  IPaymentSplit,
  IPOSProduct,
  ISaleReceipt,
  EPaymentMethod,
} from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'

function computeCartTotals(lines: ICartLine[]) {
  let subtotal = 0
  let discounts = 0
  let taxes = 0

  for (const line of lines) {
    const gross = line.quantity * line.unitPrice
    const discountAmount = gross * (line.discount / 100)
    const afterDiscount = gross - discountAmount
    const taxAmount = afterDiscount * (line.ivaRate / 100)

    subtotal += gross
    discounts += discountAmount
    taxes += taxAmount
  }

  return { subtotal, discounts, taxes, total: subtotal - discounts + taxes }
}

/** Full-screen point-of-sale flow (FDS-006): search → cart → customer → payment → receipt. */
export function POSPage() {
  const searchInputRef = useRef<HTMLInputElement>(null)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const { data: products = [], isFetching: productsLoading } = usePOSProducts(debouncedSearch)

  const [cart, setCart] = useState<ICartLine[]>([])
  const [customer, setCustomer] = useState<ICustomerOption | null>(null)
  const [customerSelectorOpen, setCustomerSelectorOpen] = useState(false)

  const [payments, setPayments] = useState<IPaymentSplit[]>([])
  const [paymentModalOpen, setPaymentModalOpen] = useState(false)
  const [receipt, setReceipt] = useState<ISaleReceipt | null>(null)

  const [suspendedModalOpen, setSuspendedModalOpen] = useState(false)

  const [discountModalOpen, setDiscountModalOpen] = useState(false)
  const [discountLineId, setDiscountLineId] = useState<string | null>(null)
  const [discountValue, setDiscountValue] = useState('')

  const checkout = useCheckout()
  const suspendSale = useSuspendSale()
  const { data: suspendedSales = [] } = useSuspendedSales()
  const deleteSuspended = useDeleteSuspendedSale()

  const totals = computeCartTotals(cart)
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0)
  const paid = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const remaining = totals.total - paid
  const canConfirm = cart.length > 0 && payments.length > 0 && remaining <= 0

  function addToCart(product: IPOSProduct) {
    if (product.stock <= 0) {
      notify.warning('Este producto no tiene stock disponible.')
      return
    }
    setCart((previous) => {
      const existing = previous.find((line) => line.productId === product.id)
      if (existing) {
        if (existing.quantity >= product.stock) {
          notify.warning('No hay más stock disponible para este producto.')
          return previous
        }
        return previous.map((line) =>
          line.id === existing.id ? { ...line, quantity: line.quantity + 1 } : line,
        )
      }
      const newLine: ICartLine = {
        id: crypto.randomUUID(),
        productId: product.id,
        productName: product.name,
        presentationName: product.presentationName,
        imageUrl: product.imageUrl,
        quantity: 1,
        unitPrice: product.price,
        discount: 0,
        ivaRate: product.ivaRate,
        stock: product.stock,
      }
      return [...previous, newLine]
    })
  }

  function handleScan(value: string) {
    if (!value.trim()) return
    const match = products.find((product) => product.barcode === value || product.sku === value)
    if (match) {
      addToCart(match)
      setSearch('')
    }
  }

  function updateQuantity(id: string, quantity: number) {
    setCart((previous) =>
      previous.map((line) =>
        line.id === id ? { ...line, quantity: Math.min(Math.max(quantity, 1), line.stock) } : line,
      ),
    )
  }

  function removeLine(id: string) {
    setCart((previous) => previous.filter((line) => line.id !== id))
  }

  function addPayment(method: EPaymentMethod) {
    setPayments((previous) => [...previous, createEmptyPayment(method, Math.max(remaining, 0))])
  }

  function updatePaymentAmount(id: string, amount: number) {
    setPayments((previous) => previous.map((payment) => (payment.id === id ? { ...payment, amount } : payment)))
  }

  function updatePaymentReference(id: string, reference: string) {
    setPayments((previous) =>
      previous.map((payment) => (payment.id === id ? { ...payment, reference } : payment)),
    )
  }

  function removePayment(id: string) {
    setPayments((previous) => previous.filter((payment) => payment.id !== id))
  }

  function buildPayload(withPayments: boolean): ICheckoutPayload {
    return {
      customerId: customer?.id ?? null,
      lines: cart.map((line) => ({
        productId: line.productId,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        discount: line.discount,
        ivaRate: line.ivaRate,
      })),
      payments: withPayments
        ? payments.map((payment) => ({ method: payment.method, amount: payment.amount, reference: payment.reference }))
        : [],
      notes: null,
    }
  }

  function resetSale() {
    setCart([])
    setCustomer(null)
    setPayments([])
    setReceipt(null)
    setPaymentModalOpen(false)
  }

  async function handleConfirmSale() {
    try {
      const result = await checkout.mutateAsync(buildPayload(true))
      setReceipt(result)
    } catch {
      // surfaced inline via checkout.isError
    }
  }

  async function handleSuspend() {
    await suspendSale.mutateAsync(buildPayload(false))
    resetSale()
  }

  function applyDiscount() {
    if (!discountLineId) return
    const parsed = Math.min(Math.max(Number(discountValue) || 0, 0), 100)
    setCart((previous) =>
      previous.map((line) => (line.id === discountLineId ? { ...line, discount: parsed } : line)),
    )
    setDiscountModalOpen(false)
    setDiscountLineId(null)
    setDiscountValue('')
  }

  const shortcutStateRef = useRef({
    cartLength: cart.length,
    paymentModalOpen,
    receipt,
    canConfirm,
    suspendedModalOpen,
    discountModalOpen,
    suspendPending: suspendSale.isPending,
  })
  useEffect(() => {
    shortcutStateRef.current = {
      cartLength: cart.length,
      paymentModalOpen,
      receipt,
      canConfirm,
      suspendedModalOpen,
      discountModalOpen,
      suspendPending: suspendSale.isPending,
    }
  })

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const state = shortcutStateRef.current

      switch (event.key) {
        case 'F2':
          event.preventDefault()
          searchInputRef.current?.focus()
          break
        case 'F4':
          event.preventDefault()
          setCustomerSelectorOpen(true)
          break
        case 'F6':
          event.preventDefault()
          if (state.cartLength > 0) setDiscountModalOpen(true)
          break
        case 'F8':
          event.preventDefault()
          if (state.cartLength > 0 && !state.suspendPending) void handleSuspend()
          break
        case 'F9':
          event.preventDefault()
          if (state.cartLength > 0) setPaymentModalOpen(true)
          break
        case 'F10':
          event.preventDefault()
          if (state.paymentModalOpen && !state.receipt && state.canConfirm) void handleConfirmSale()
          break
        case 'Escape':
          if (state.discountModalOpen) setDiscountModalOpen(false)
          else if (state.suspendedModalOpen) setSuspendedModalOpen(false)
          else if (state.paymentModalOpen) setPaymentModalOpen(false)
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex h-full flex-col">
      <div className="border-b p-3">
        <BarcodeInput
          ref={searchInputRef}
          value={search}
          onChange={setSearch}
          onScan={handleScan}
          loading={productsLoading}
          className="max-w-xl"
        />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[1fr_384px]">
        <div className="min-h-0 overflow-y-auto p-4">
          <ProductGrid products={products} loading={productsLoading} onSelect={addToCart} />
        </div>

        <div className="flex min-h-0 flex-col border-t bg-card lg:border-t-0 lg:border-l">
          <div className="p-3">
            <CustomerSelector
              customer={customer}
              onChange={setCustomer}
              open={customerSelectorOpen}
              onOpenChange={setCustomerSelectorOpen}
            />
          </div>

          <div className="min-h-0 flex-1 divide-y overflow-y-auto px-3">
            {cart.length === 0 ? (
              <EmptyState
                icon={<ShoppingCart className="size-6" />}
                title="Carrito vacío"
                description="Busca o escanea un producto para agregarlo."
              />
            ) : (
              cart.map((line) => (
                <CartItem key={line.id} line={line} onQuantityChange={updateQuantity} onRemove={removeLine} />
              ))
            )}
          </div>

          <div className="space-y-3 border-t p-3">
            <SaleSummary
              subtotal={totals.subtotal}
              discounts={totals.discounts}
              taxes={totals.taxes}
              total={totals.total}
              itemCount={itemCount}
            />

            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={cart.length === 0}
                loading={suspendSale.isPending}
                onClick={() => void handleSuspend()}
              >
                Suspender (F8)
              </Button>
              <Button type="button" disabled={cart.length === 0} onClick={() => setPaymentModalOpen(true)}>
                Cobrar (F9)
              </Button>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              fullWidth
              className="gap-2"
              onClick={() => setSuspendedModalOpen(true)}
            >
              <Clock3 className="size-4" />
              Ventas suspendidas
              {suspendedSales.length > 0 && <Badge variant="neutral">{suspendedSales.length}</Badge>}
            </Button>
          </div>
        </div>
      </div>

      <Modal
        open={paymentModalOpen}
        onOpenChange={(open) => {
          setPaymentModalOpen(open)
          if (!open && receipt) resetSale()
        }}
        title={receipt ? 'Venta confirmada' : 'Cobrar venta'}
        size="md"
      >
        {receipt ? (
          <ReceiptPreview
            receipt={receipt}
            onPrint={() => window.print()}
            onDownloadPdf={() => notify.info('Descarga de PDF disponible próximamente.')}
            onEmail={() => notify.info('Envío por correo disponible próximamente.')}
            onNewSale={resetSale}
          />
        ) : (
          <div className="space-y-4">
            <PaymentPanel
              total={totals.total}
              payments={payments}
              onAddPayment={addPayment}
              onUpdateAmount={updatePaymentAmount}
              onUpdateReference={updatePaymentReference}
              onRemovePayment={removePayment}
            />
            {checkout.isError && (
              <p className="text-sm text-destructive">No se pudo registrar la venta. Intenta de nuevo.</p>
            )}
            <Button
              type="button"
              fullWidth
              size="lg"
              disabled={!canConfirm}
              loading={checkout.isPending}
              onClick={() => void handleConfirmSale()}
            >
              Confirmar venta (F10)
            </Button>
          </div>
        )}
      </Modal>

      <Modal open={suspendedModalOpen} onOpenChange={setSuspendedModalOpen} title="Ventas suspendidas" size="md">
        {suspendedSales.length === 0 ? (
          <EmptyState icon={<Clock3 className="size-6" />} title="No hay ventas suspendidas" />
        ) : (
          <div className="space-y-2">
            {suspendedSales.map((sale) => (
              <div key={sale.id} className="flex items-center justify-between rounded-card border p-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{sale.number}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {sale.customerName} · {format(new Date(sale.date), "d MMM yyyy, HH:mm", { locale: es })} ·{' '}
                    {sale.itemCount} productos
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">{formatCurrencyCOP(sale.total)}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    aria-label="Eliminar venta suspendida"
                    onClick={() => deleteSuspended.mutate(sale.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>

      <Modal
        open={discountModalOpen}
        onOpenChange={setDiscountModalOpen}
        title="Aplicar descuento"
        size="sm"
        footer={
          <>
            <Button type="button" variant="outline" onClick={() => setDiscountModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="button" disabled={!discountLineId} onClick={applyDiscount}>
              Aplicar
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Producto</label>
            <Select value={discountLineId ?? ''} onValueChange={setDiscountLineId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecciona un producto del carrito" />
              </SelectTrigger>
              <SelectContent>
                {cart.map((line) => (
                  <SelectItem key={line.id} value={line.id}>
                    {line.productName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Descuento (%)</label>
            <Input
              inputMode="numeric"
              placeholder="0"
              value={discountValue}
              onChange={(event) => setDiscountValue(event.target.value.replace(/\D/g, ''))}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}
