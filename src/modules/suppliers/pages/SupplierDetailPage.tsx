import * as React from 'react'
import { useNavigate, useParams } from 'react-router'
import { Package, Pencil, Power, TrendingUp } from 'lucide-react'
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
import { SUPPLIER_STATUS_LABEL, SUPPLIER_STATUS_VARIANT } from '@/modules/suppliers/constants/supplier.constants'
import {
  useDeactivateSupplier,
  useSupplier,
  useSupplierHistory,
  useSupplierPurchases,
  useSupplierStats,
  useSupplierSuppliedProducts,
} from '@/modules/suppliers/hooks'
import { ESupplierStatus } from '@/modules/suppliers/types/supplier.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function SupplierDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: supplier, isLoading } = useSupplier(id)
  const { data: stats } = useSupplierStats(id)
  const { data: purchases = [] } = useSupplierPurchases(id)
  const { data: suppliedProducts = [] } = useSupplierSuppliedProducts(id)
  const { data: history = [] } = useSupplierHistory(id)

  const deactivateSupplier = useDeactivateSupplier()
  const [confirmDeactivateOpen, setConfirmDeactivateOpen] = React.useState(false)

  if (isLoading || !supplier) {
    return (
      <div className="space-y-6">
        <PageHeader title="Proveedor" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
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
        title={supplier.name}
        description={`NIT: ${supplier.nit}`}
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Pencil className="size-4" />}
              onClick={() => void navigate(`/suppliers/${supplier.id}/edit`)}
            >
              Editar
            </Button>
            <Button
              variant="danger"
              leftIcon={<Power className="size-4" />}
              disabled={supplier.status === ESupplierStatus.INACTIVE}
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
              <TabsList>
                <TabsTrigger value="purchases">Compras</TabsTrigger>
                <TabsTrigger value="products">Productos suministrados</TabsTrigger>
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
                          <TableHead>Orden</TableHead>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Productos</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {purchases.map((purchase) => (
                          <TableRow key={purchase.id}>
                            <TableCell className="font-medium text-foreground">{purchase.orderNumber}</TableCell>
                            <TableCell>{format(new Date(purchase.date), 'd MMM yyyy', { locale: es })}</TableCell>
                            <TableCell>{purchase.itemCount}</TableCell>
                            <TableCell className="text-right">{formatCurrencyCOP(purchase.total)}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </TabsContent>

                <TabsContent value="products">
                  {suppliedProducts.length === 0 ? (
                    <EmptyState icon={<Package className="size-6" />} title="Sin productos suministrados" />
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {suppliedProducts.map((product) => (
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
                <Badge variant={SUPPLIER_STATUS_VARIANT[supplier.status]}>
                  {SUPPLIER_STATUS_LABEL[supplier.status]}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Contacto</span>
                  <span className="font-medium text-foreground">{supplier.contactName ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Teléfono</span>
                  <span className="font-medium text-foreground">{supplier.phone ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Correo</span>
                  <span className="font-medium text-foreground">{supplier.email ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Ciudad</span>
                  <span className="font-medium text-foreground">{supplier.city ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Condiciones de pago</span>
                  <span className="font-medium text-foreground">{supplier.paymentTerms ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Tiempo de entrega</span>
                  <span className="font-medium text-foreground">{supplier.deliveryTime ?? '—'}</span>
                </div>
              </CardContent>
            </Card>

            {stats && (
              <Card className="gap-3 py-5">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                  <TrendingUp className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Valor comprado</span>
                    <span className="font-medium text-foreground">{formatCurrencyCOP(stats.totalPurchased)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Última compra</span>
                    <span className="font-medium text-foreground">
                      {stats.lastPurchaseDate ? format(new Date(stats.lastPurchaseDate), 'd MMM yyyy', { locale: es }) : '—'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {supplier.notes && (
              <Card className="gap-2 py-5">
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">Observaciones</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">{supplier.notes}</CardContent>
              </Card>
            )}
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmDeactivateOpen}
        onOpenChange={setConfirmDeactivateOpen}
        title={`¿Desactivar a "${supplier.name}"?`}
        description="El proveedor dejará de estar disponible para nuevas compras. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateSupplier.isPending}
        onConfirm={() => {
          deactivateSupplier.mutate(supplier.id, { onSuccess: () => setConfirmDeactivateOpen(false) })
        }}
      />
    </div>
  )
}
