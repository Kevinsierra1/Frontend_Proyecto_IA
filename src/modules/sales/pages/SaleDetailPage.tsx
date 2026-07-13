import * as React from 'react'
import { useParams } from 'react-router'
import { CircleDollarSign, Package, RotateCcw, Store, Truck, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfirmDialog } from '@/shared/dialogs'
import { Modal } from '@/shared/dialogs/Modal'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Timeline, type TimelineItem } from '@/shared/components/data-display/Timeline'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { Content, PageHeader } from '@/shared/layout'
import { PaymentPanel, SaleReturnDialog } from '@/modules/sales/components'
import {
  PAYMENT_METHOD_LABEL,
  SALE_ORIGIN_LABEL,
  SALE_ORIGIN_VARIANT,
  SALE_STATUS_LABEL,
  SALE_STATUS_VARIANT,
} from '@/modules/sales/constants/sale.constants'
import { useConfirmAndCollectSale, useSale, useSaleHistory, useVoidSale } from '@/modules/sales/hooks'
import { createEmptyPayment } from '@/modules/sales/schemas/checkout.schema'
import { EFulfillmentType, ESaleStatus, type EPaymentMethod, type IPaymentSplit } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function SaleDetailPage() {
  const { id } = useParams<{ id: string }>()

  const { data: sale, isLoading } = useSale(id)
  const { data: history = [] } = useSaleHistory(id)
  const voidSale = useVoidSale()
  const confirmAndCollect = useConfirmAndCollectSale()

  const [confirmVoidOpen, setConfirmVoidOpen] = React.useState(false)
  const [returnDialogOpen, setReturnDialogOpen] = React.useState(false)
  const [collectDialogOpen, setCollectDialogOpen] = React.useState(false)
  const [payments, setPayments] = React.useState<IPaymentSplit[]>([])

  if (isLoading || !sale) {
    return (
      <div className="space-y-6">
        <PageHeader title="Venta" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  const canVoid = sale.status === ESaleStatus.COMPLETED
  const canReturn = sale.status === ESaleStatus.COMPLETED
  // "suspended" collapses Draft/Pending/InventoryReserved (see SaleQueries.MapListStatus) — a sale
  // that isn't really InventoryReserved yet cleanly fails Sale.Confirm() server-side (surfaced as a
  // toast), so no extra frontend status granularity is needed here.
  const canCollect = sale.status === ESaleStatus.SUSPENDED

  const paid = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const remaining = sale.total - paid

  function addPayment(method: EPaymentMethod) {
    setPayments((previous) => [...previous, createEmptyPayment(method, Math.max(remaining, 0))])
  }

  function updatePaymentAmount(paymentId: string, amount: number) {
    setPayments((previous) => previous.map((payment) => (payment.id === paymentId ? { ...payment, amount } : payment)))
  }

  function updatePaymentReference(paymentId: string, reference: string) {
    setPayments((previous) =>
      previous.map((payment) => (payment.id === paymentId ? { ...payment, reference } : payment)),
    )
  }

  function removePayment(paymentId: string) {
    setPayments((previous) => previous.filter((payment) => payment.id !== paymentId))
  }

  const timelineItems: TimelineItem[] = history.map((event) => ({
    id: event.id,
    title: event.description,
    description: `Por ${event.userName}`,
    timestamp: new Date(event.createdAt),
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title={sale.number}
        description={`Registrada el ${format(new Date(sale.date), "d MMM yyyy, HH:mm", { locale: es })}`}
        actions={
          <>
            {canCollect && (
              <Button
                leftIcon={<CircleDollarSign className="size-4" />}
                onClick={() => setCollectDialogOpen(true)}
              >
                Confirmar y cobrar
              </Button>
            )}
            {canReturn && (
              <Button
                variant="outline"
                leftIcon={<RotateCcw className="size-4" />}
                onClick={() => setReturnDialogOpen(true)}
              >
                Registrar devolución
              </Button>
            )}
            {canVoid && (
              <Button
                variant="danger"
                leftIcon={<XCircle className="size-4" />}
                onClick={() => setConfirmVoidOpen(true)}
              >
                Anular venta
              </Button>
            )}
          </>
        }
      />

      <Content>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Tabs defaultValue="items">
              <TabsList>
                <TabsTrigger value="items">Productos</TabsTrigger>
                <TabsTrigger value="payments">Pagos</TabsTrigger>
                <TabsTrigger value="history">Auditoría</TabsTrigger>
              </TabsList>

              <div className="mt-4 rounded-card border bg-card p-6">
                <TabsContent value="items">
                  {sale.lines.length === 0 ? (
                    <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                      <Package className="size-4" />
                      Esta venta no tiene productos.
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Producto</TableHead>
                          <TableHead>Cantidad</TableHead>
                          <TableHead>Precio unit.</TableHead>
                          <TableHead>Desc.</TableHead>
                          <TableHead>IVA</TableHead>
                          <TableHead className="text-right">Subtotal</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sale.lines.map((line) => {
                          const gross = line.quantity * line.unitPrice
                          const afterDiscount = gross - gross * (line.discount / 100)
                          const lineTotal = afterDiscount + afterDiscount * (line.ivaRate / 100)
                          return (
                            <TableRow key={line.id}>
                              <TableCell className="font-medium text-foreground">{line.productName}</TableCell>
                              <TableCell>{line.quantity}</TableCell>
                              <TableCell>{formatCurrencyCOP(line.unitPrice)}</TableCell>
                              <TableCell>{line.discount}%</TableCell>
                              <TableCell>{line.ivaRate}%</TableCell>
                              <TableCell className="text-right">{formatCurrencyCOP(lineTotal)}</TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TableCell colSpan={5}>Total</TableCell>
                          <TableCell className="text-right font-semibold">{formatCurrencyCOP(sale.total)}</TableCell>
                        </TableRow>
                      </TableFooter>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="payments">
                  {sale.payments.length === 0 ? (
                    <div className="flex items-center justify-center py-10 text-sm text-muted-foreground">
                      Sin pagos registrados.
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Método</TableHead>
                          <TableHead>Referencia</TableHead>
                          <TableHead className="text-right">Monto</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sale.payments.map((payment) => (
                          <TableRow key={payment.id}>
                            <TableCell className="font-medium text-foreground">
                              {PAYMENT_METHOD_LABEL[payment.method]}
                            </TableCell>
                            <TableCell>{payment.reference ?? '—'}</TableCell>
                            <TableCell className="text-right">{formatCurrencyCOP(payment.amount)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="history">
                  {timelineItems.length === 0 ? (
                    <EmptyState title="Sin actividad registrada" />
                  ) : (
                    <Timeline items={timelineItems} />
                  )}
                </TabsContent>
              </div>
            </Tabs>
          </div>

          <div className="space-y-4">
            <Card className="gap-3 py-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                <Badge variant={SALE_STATUS_VARIANT[sale.status]}>{SALE_STATUS_LABEL[sale.status]}</Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Cliente</span>
                  <span className="font-medium text-foreground">{sale.customerName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Cajero</span>
                  <span className="font-medium text-foreground">{sale.cashierName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Origen</span>
                  <Badge variant={SALE_ORIGIN_VARIANT[sale.saleOrigin] ?? 'neutral'}>
                    {SALE_ORIGIN_LABEL[sale.saleOrigin] ?? sale.saleOrigin}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(sale.subtotal)}</span>
                </div>
                {sale.discounts > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Descuentos</span>
                    <span className="font-medium text-destructive">-{formatCurrencyCOP(sale.discounts)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Impuestos</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(sale.taxes)}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-base font-semibold text-foreground">{formatCurrencyCOP(sale.total)}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="gap-3 py-5">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <Badge variant={sale.fulfillmentType === EFulfillmentType.DELIVERY ? 'info' : 'neutral'} className="gap-1.5">
                  {sale.fulfillmentType === EFulfillmentType.DELIVERY ? (
                    <Truck className="size-3" />
                  ) : (
                    <Store className="size-3" />
                  )}
                  {sale.fulfillmentType === EFulfillmentType.DELIVERY ? 'Domicilio' : 'Recoger en tienda'}
                </Badge>

                {sale.fulfillmentType === EFulfillmentType.DELIVERY && (
                  <div className="space-y-1 pt-1">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Recibe</span>
                      <span className="font-medium text-foreground">{sale.deliveryRecipientName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Teléfono</span>
                      <span className="font-medium text-foreground">{sale.deliveryPhone}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="shrink-0 text-muted-foreground">Dirección</span>
                      <span className="text-right font-medium text-foreground">{sale.deliveryAddress}</span>
                    </div>
                  </div>
                )}

                {sale.preferredPaymentMethod && (
                  <div className="flex items-center justify-between border-t pt-2">
                    <span className="text-muted-foreground">Pago preferido</span>
                    <span className="font-medium text-foreground">{sale.preferredPaymentMethod}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmVoidOpen}
        onOpenChange={setConfirmVoidOpen}
        title={`¿Anular la venta "${sale.number}"?`}
        description="Esta acción revertirá el movimiento de inventario asociado y no se puede deshacer."
        confirmLabel="Anular venta"
        loading={voidSale.isPending}
        onConfirm={() => {
          voidSale.mutate(sale.id, { onSuccess: () => setConfirmVoidOpen(false) })
        }}
      />

      <SaleReturnDialog open={returnDialogOpen} onOpenChange={setReturnDialogOpen} sale={sale} />

      <Modal
        open={collectDialogOpen}
        onOpenChange={(open) => {
          setCollectDialogOpen(open)
          if (!open) setPayments([])
        }}
        title="Confirmar y cobrar"
        description="Confirma el pedido, emite la factura y registra el pago recibido del cliente."
        size="md"
      >
        <div className="space-y-4">
          <PaymentPanel
            total={sale.total}
            payments={payments}
            onAddPayment={addPayment}
            onUpdateAmount={updatePaymentAmount}
            onUpdateReference={updatePaymentReference}
            onRemovePayment={removePayment}
          />
          {confirmAndCollect.isError && (
            <p className="text-sm text-destructive">
              No se pudo confirmar la venta. Verifica que el pedido siga con inventario reservado e intenta de nuevo.
            </p>
          )}
          <Button
            type="button"
            fullWidth
            size="lg"
            disabled={payments.length === 0 || remaining > 0}
            loading={confirmAndCollect.isPending}
            onClick={() => {
              confirmAndCollect.mutate(
                { saleId: sale.id, payments },
                { onSuccess: () => setCollectDialogOpen(false) },
              )
            }}
          >
            Confirmar venta y registrar pago
          </Button>
        </div>
      </Modal>
    </div>
  )
}
