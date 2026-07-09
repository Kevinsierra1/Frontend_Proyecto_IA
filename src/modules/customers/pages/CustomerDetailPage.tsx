import * as React from 'react'
import { useNavigate, useParams } from 'react-router'
import { Heart, Package, Pencil, Power, Sparkles } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfirmDialog } from '@/shared/dialogs'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Timeline, type TimelineItem } from '@/shared/components/data-display/Timeline'
import { Content, PageHeader } from '@/shared/layout'
import {
  CUSTOMER_DOCUMENT_TYPE_LABEL,
  CUSTOMER_STATUS_LABEL,
  CUSTOMER_STATUS_VARIANT,
} from '@/modules/customers/constants/customer.constants'
import {
  useCustomer,
  useCustomerFavoriteProducts,
  useCustomerHistory,
  useCustomerInvoices,
  useCustomerRecentPurchases,
  useCustomerReturns,
  useDeactivateCustomer,
} from '@/modules/customers/hooks'
import { ECustomerStatus } from '@/modules/customers/types/customer.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: customer, isLoading } = useCustomer(id)
  const { data: purchases = [] } = useCustomerRecentPurchases(id)
  const { data: favoriteProducts = [] } = useCustomerFavoriteProducts(id)
  const { data: invoices = [] } = useCustomerInvoices(id)
  const { data: returns = [] } = useCustomerReturns(id)
  const { data: history = [] } = useCustomerHistory(id)

  const deactivateCustomer = useDeactivateCustomer()
  const [confirmDeactivateOpen, setConfirmDeactivateOpen] = React.useState(false)

  if (isLoading || !customer) {
    return (
      <div className="space-y-6">
        <PageHeader title="Cliente" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  const fullName = `${customer.firstName} ${customer.lastName}`
  const timelineItems: TimelineItem[] = history.map((event) => ({
    id: event.id,
    title: event.description,
    description: `Por ${event.userName}`,
    timestamp: new Date(event.createdAt),
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title={fullName}
        description={`${CUSTOMER_DOCUMENT_TYPE_LABEL[customer.documentType]}: ${customer.document}`}
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Pencil className="size-4" />}
              onClick={() => void navigate(`/customers/${customer.id}/edit`)}
            >
              Editar
            </Button>
            <Button
              variant="danger"
              leftIcon={<Power className="size-4" />}
              disabled={customer.status === ECustomerStatus.INACTIVE}
              onClick={() => setConfirmDeactivateOpen(true)}
            >
              Desactivar
            </Button>
          </>
        }
      />

      <Content>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Tabs defaultValue="purchases">
              <TabsList className="w-full flex-wrap sm:w-auto">
                <TabsTrigger value="purchases">Compras recientes</TabsTrigger>
                <TabsTrigger value="favorites">Productos favoritos</TabsTrigger>
                <TabsTrigger value="invoices">Facturas</TabsTrigger>
                <TabsTrigger value="returns">Devoluciones</TabsTrigger>
                <TabsTrigger value="history">Auditoría</TabsTrigger>
              </TabsList>

              <div className="mt-4 rounded-card border bg-card p-6">
                <TabsContent value="purchases">
                  {purchases.length === 0 ? (
                    <EmptyState icon={<Package className="size-6" />} title="Sin compras registradas" />
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Factura</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Productos</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {purchases.map((purchase) => (
                          <TableRow key={purchase.id}>
                            <TableCell className="font-medium text-foreground">{purchase.saleNumber}</TableCell>
                            <TableCell>{format(new Date(purchase.date), 'd MMM yyyy', { locale: es })}</TableCell>
                            <TableCell>{purchase.itemCount}</TableCell>
                            <TableCell className="text-right">{formatCurrencyCOP(purchase.total)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="favorites">
                  {favoriteProducts.length === 0 ? (
                    <EmptyState icon={<Heart className="size-6" />} title="Sin productos favoritos" />
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {favoriteProducts.map((product) => (
                        <div key={product.id} className="flex items-center gap-2 rounded-card border p-2.5">
                          {product.imageUrl ? (
                            <img
                              src={product.imageUrl}
                              alt={product.productName}
                              className="size-10 shrink-0 rounded-sm border object-cover"
                            />
                          ) : (
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-muted text-muted-foreground">
                              <Package className="size-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-foreground">{product.productName}</p>
                            <p className="text-[11px] text-muted-foreground">{product.purchaseCount} compras</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="invoices">
                  {invoices.length === 0 ? (
                    <EmptyState title="Sin facturas registradas" />
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Número</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Estado</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {invoices.map((invoice) => (
                          <TableRow key={invoice.id}>
                            <TableCell className="font-medium text-foreground">{invoice.number}</TableCell>
                            <TableCell>{format(new Date(invoice.date), 'd MMM yyyy', { locale: es })}</TableCell>
                            <TableCell>{invoice.status}</TableCell>
                            <TableCell className="text-right">{formatCurrencyCOP(invoice.total)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="returns">
                  {returns.length === 0 ? (
                    <EmptyState title="Sin devoluciones registradas" />
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Venta</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Motivo</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {returns.map((customerReturn) => (
                          <TableRow key={customerReturn.id}>
                            <TableCell className="font-medium text-foreground">{customerReturn.saleNumber}</TableCell>
                            <TableCell>{format(new Date(customerReturn.date), 'd MMM yyyy', { locale: es })}</TableCell>
                            <TableCell>{customerReturn.reason}</TableCell>
                            <TableCell className="text-right">{formatCurrencyCOP(customerReturn.total)}</TableCell>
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
                <CardTitle className="text-sm font-medium text-muted-foreground">Información</CardTitle>
                <div className="flex items-center gap-1.5">
                  {customer.isFrequent && (
                    <Badge variant="premium">
                      <Sparkles className="size-3" /> Frecuente
                    </Badge>
                  )}
                  <Badge variant={CUSTOMER_STATUS_VARIANT[customer.status]}>
                    {CUSTOMER_STATUS_LABEL[customer.status]}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Teléfono</span>
                  <span className="font-medium text-foreground">{customer.phone ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Celular</span>
                  <span className="font-medium text-foreground">{customer.mobile ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Correo</span>
                  <span className="font-medium text-foreground">{customer.email ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Ciudad</span>
                  <span className="font-medium text-foreground">{customer.city ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Dirección</span>
                  <span className="font-medium text-foreground">{customer.address ?? '—'}</span>
                </div>
                {customer.creditLimit !== null && (
                  <div className="flex items-center justify-between border-t pt-2">
                    <span className="text-muted-foreground">Cupo de crédito</span>
                    <span className="font-medium text-foreground">{formatCurrencyCOP(customer.creditLimit)}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {customer.notes && (
              <Card className="gap-2 py-5">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Observaciones</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{customer.notes}</CardContent>
              </Card>
            )}
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmDeactivateOpen}
        onOpenChange={setConfirmDeactivateOpen}
        title={`¿Desactivar a "${fullName}"?`}
        description="El cliente dejará de estar disponible para nuevas ventas. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateCustomer.isPending}
        onConfirm={() => {
          deactivateCustomer.mutate(customer.id, { onSuccess: () => setConfirmDeactivateOpen(false) })
        }}
      />
    </div>
  )
}
