import * as React from 'react'
import { useNavigate, useParams } from 'react-router'
import { Package, Pencil, Power, ShoppingCart, TrendingUp, Upload } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfirmDialog } from '@/shared/dialogs'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import {
  InventoryCard,
  PresentationsManager,
  PriceCard,
  ProductHistory,
  ProductStatusBadge,
} from '@/modules/products/components'
import {
  useDeactivateProduct,
  useDuplicateProduct,
  useProduct,
  useProductHistory,
  useProductSummary,
} from '@/modules/products/hooks'
import { EProductStatus } from '@/modules/products/types/product.types'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: product, isLoading } = useProduct(id)
  const { data: summary } = useProductSummary(id)
  const { data: history = [] } = useProductHistory(id)
  const deactivateProduct = useDeactivateProduct()
  const duplicateProduct = useDuplicateProduct()

  const [confirmDeactivateOpen, setConfirmDeactivateOpen] = React.useState(false)

  if (isLoading || !product) {
    return (
      <div className="space-y-6">
        <PageHeader title="Producto" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={product.name}
        description={`SKU: ${product.sku}${product.barcode ? ` · Código de barras: ${product.barcode}` : ''}`}
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Upload className="size-4" />}
              onClick={() => duplicateProduct.mutate(product.id)}
              loading={duplicateProduct.isPending}
            >
              Duplicar
            </Button>
            <Button
              variant="outline"
              leftIcon={<Pencil className="size-4" />}
              onClick={() => navigate(`/catalog/products/${product.id}/edit`)}
            >
              Editar
            </Button>
            <Button
              variant="danger"
              leftIcon={<Power className="size-4" />}
              disabled={product.status === EProductStatus.INACTIVE}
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
            <Tabs defaultValue="info">
              <TabsList>
                <TabsTrigger value="info">Información</TabsTrigger>
                <TabsTrigger value="presentations">Presentaciones</TabsTrigger>
                <TabsTrigger value="media">Multimedia</TabsTrigger>
                <TabsTrigger value="history">Historial</TabsTrigger>
              </TabsList>

              <div className="mt-4 rounded-card border bg-card p-6">
                <TabsContent value="info" className="space-y-6">
                  <div className="flex items-center gap-2">
                    <ProductStatusBadge status={product.status} />
                  </div>
                  {product.description && (
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  )}
                  <dl className="grid grid-cols-2 gap-y-3 text-sm sm:grid-cols-3">
                    <DetailItem label="Categoría" value={product.categoryName} />
                    <DetailItem label="Marca" value={product.brandName} />
                    <DetailItem label="Presentación" value={product.presentationName} />
                    <DetailItem label="Unidad" value={product.unitName} />
                  </dl>
                </TabsContent>

                <TabsContent value="presentations">
                  <PresentationsManager productId={product.id} />
                </TabsContent>

                <TabsContent value="media">
                  {product.mainImageUrl || product.gallery.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[product.mainImageUrl, ...product.gallery.map((image) => image.url)]
                        .filter((url): url is string => Boolean(url))
                        .map((url) => (
                          <img
                            key={url}
                            src={url}
                            alt={product.name}
                            className="aspect-square w-full rounded-input border object-cover"
                          />
                        ))}
                    </div>
                  ) : (
                    <EmptyState icon={<Package className="size-6" />} title="Sin imágenes registradas" />
                  )}
                </TabsContent>

                <TabsContent value="history">
                  <ProductHistory events={history} />
                </TabsContent>
              </div>
            </Tabs>
          </div>

          <div className="space-y-4">
            <PriceCard
              purchasePrice={product.purchasePrice}
              salePrice={product.salePrice}
              ivaRate={product.ivaRate}
              maxDiscount={product.maxDiscount}
            />
            <InventoryCard
              currentStock={product.currentStock}
              minStock={product.minStock}
              maxStock={product.maxStock}
              tracksLots={product.tracksLots}
              tracksExpiration={product.tracksExpiration}
              allowsFractioning={product.allowsFractioning}
            />
            {summary && (
              <Card className="gap-3 py-5">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                  <TrendingUp className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <ShoppingCart className="size-3.5" /> Ventas este mes
                    </span>
                    <span className="font-medium text-foreground">{summary.salesThisMonth}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Rentabilidad</span>
                    <span className="font-medium text-foreground">{summary.profitability.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Última compra</span>
                    <span className="font-medium text-foreground">
                      {summary.lastPurchaseDate
                        ? new Date(summary.lastPurchaseDate).toLocaleDateString('es-CO')
                        : '—'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Última venta</span>
                    <span className="font-medium text-foreground">
                      {summary.lastSaleDate
                        ? new Date(summary.lastSaleDate).toLocaleDateString('es-CO')
                        : '—'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmDeactivateOpen}
        onOpenChange={setConfirmDeactivateOpen}
        title={`¿Desactivar "${product.name}"?`}
        description="El producto dejará de estar disponible para venta. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateProduct.isPending}
        onConfirm={() => {
          deactivateProduct.mutate(product.id, {
            onSuccess: () => setConfirmDeactivateOpen(false),
          })
        }}
      />
    </div>
  )
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-foreground">{value}</dd>
    </div>
  )
}
