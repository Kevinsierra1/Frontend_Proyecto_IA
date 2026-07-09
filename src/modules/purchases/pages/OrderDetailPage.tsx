import * as React from 'react'
import { useNavigate, useParams } from 'react-router'
import { Download, Package, Pencil, PackageCheck, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfirmDialog } from '@/shared/dialogs'
import { SupplierCard } from '@/shared/components/data-display'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { OrderStatus, PurchaseTimeline } from '@/modules/purchases/components'
import {
  useApproveOrder,
  useCancelOrder,
  useOrder,
  useOrderHistory,
} from '@/modules/purchases/hooks'
import { computeOrderTotals } from '@/modules/purchases/schemas/purchase-order.schema'
import { EPurchaseOrderStatus } from '@/modules/purchases/types/purchase.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function OrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: order, isLoading } = useOrder(id)
  const { data: history = [] } = useOrderHistory(id)
  const approveOrder = useApproveOrder()
  const cancelOrder = useCancelOrder()
  const [confirmCancelOpen, setConfirmCancelOpen] = React.useState(false)

  if (isLoading || !order) {
    return (
      <div className="space-y-6">
        <PageHeader title="Orden de compra" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  const totals = computeOrderTotals(order.items)
  const canEdit = order.status === EPurchaseOrderStatus.DRAFT
  const canApprove = order.status === EPurchaseOrderStatus.PENDING
  const canCancel = !(
    [EPurchaseOrderStatus.RECEIVED, EPurchaseOrderStatus.CANCELLED] as EPurchaseOrderStatus[]
  ).includes(order.status)
  const canReceive = (
    [EPurchaseOrderStatus.APPROVED, EPurchaseOrderStatus.PARTIALLY_RECEIVED] as EPurchaseOrderStatus[]
  ).includes(order.status)

  return (
    <div className="space-y-6">
      <PageHeader
        title={order.number}
        description={`Creada el ${format(new Date(order.createdAt), 'd MMM yyyy', { locale: es })}`}
        actions={
          <>
            <Button variant="outline" leftIcon={<Download className="size-4" />}>
              Descargar PDF
            </Button>
            {canEdit && (
              <Button
                variant="outline"
                leftIcon={<Pencil className="size-4" />}
                onClick={() => void navigate(`/purchases/orders/${order.id}/edit`)}
              >
                Editar
              </Button>
            )}
            {canReceive && (
              <Button
                leftIcon={<PackageCheck className="size-4" />}
                onClick={() => void navigate(`/purchases/receptions?orderId=${order.id}`)}
              >
                Registrar recepción
              </Button>
            )}
            {canApprove && (
              <Button
                leftIcon={<PackageCheck className="size-4" />}
                loading={approveOrder.isPending}
                onClick={() => approveOrder.mutate(order.id)}
              >
                Aprobar
              </Button>
            )}
            {canCancel && (
              <Button
                variant="danger"
                leftIcon={<XCircle className="size-4" />}
                onClick={() => setConfirmCancelOpen(true)}
              >
                Cancelar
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
                <TabsTrigger value="history">Historial</TabsTrigger>
              </TabsList>

              <div className="mt-4 rounded-card border bg-card p-6">
                <TabsContent value="items">
                  {order.items.length === 0 ? (
                    <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                      <Package className="size-4" />
                      Esta orden no tiene productos.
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
                        {order.items.map((item) => {
                          const gross = item.quantity * item.unitPrice
                          const afterDiscount = gross - gross * (item.discount / 100)
                          const lineTotal = afterDiscount + afterDiscount * (item.ivaRate / 100)
                          return (
                            <TableRow key={item.id}>
                              <TableCell className="font-medium text-foreground">{item.productName}</TableCell>
                              <TableCell>{item.quantity}</TableCell>
                              <TableCell>{formatCurrencyCOP(item.unitPrice)}</TableCell>
                              <TableCell>{item.discount}%</TableCell>
                              <TableCell>{item.ivaRate}%</TableCell>
                              <TableCell className="text-right">{formatCurrencyCOP(lineTotal)}</TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TableCell colSpan={5}>Total</TableCell>
                          <TableCell className="text-right font-semibold">
                            {formatCurrencyCOP(totals.total)}
                          </TableCell>
                        </TableRow>
                      </TableFooter>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="history">
                  <PurchaseTimeline events={history} />
                </TabsContent>
              </div>
            </Tabs>
          </div>

          <div className="space-y-4">
            <SupplierCard name={order.supplierName} />

            <Card className="gap-3 py-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                <OrderStatus status={order.status} />
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Responsable</span>
                  <span className="font-medium text-foreground">{order.responsibleName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Fecha estimada de entrega</span>
                  <span className="font-medium text-foreground">
                    {order.estimatedDeliveryDate
                      ? format(new Date(order.estimatedDeliveryDate), 'd MMM yyyy', { locale: es })
                      : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Moneda</span>
                  <span className="font-medium text-foreground">{order.currency}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-base font-semibold text-foreground">
                    {formatCurrencyCOP(order.total)}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmCancelOpen}
        onOpenChange={setConfirmCancelOpen}
        title={`¿Cancelar la orden "${order.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Cancelar orden"
        loading={cancelOrder.isPending}
        onConfirm={() => {
          cancelOrder.mutate(order.id, { onSuccess: () => setConfirmCancelOpen(false) })
        }}
      />
    </div>
  )
}
