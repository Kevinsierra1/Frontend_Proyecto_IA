import * as React from 'react'
import { Download, Eye, History, Pencil, Plus, Power, Upload } from 'lucide-react'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/shared/dialogs'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import {
  ProductCard,
  ProductFilters,
  ProductImportDialog,
} from '@/modules/products/components'
import {
  useDeactivateProduct,
  useDuplicateProduct,
  useExportProducts,
  useProductQueryParams,
  useProducts,
} from '@/modules/products/hooks'
import { EProductStatus, type IProductListItem } from '@/modules/products/types/product.types'
import { buildProductsColumns } from './products-columns'

export function ProductsListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useProductQueryParams()

  const { data, isLoading } = useProducts(params)
  const deactivateProduct = useDeactivateProduct()
  const duplicateProduct = useDuplicateProduct()
  const exportProducts = useExportProducts()

  const [importOpen, setImportOpen] = React.useState(false)
  const [productToDeactivate, setProductToDeactivate] = React.useState<IProductListItem | null>(null)

  const buildActions = (product: IProductListItem): ActionsDropdownAction[] => [
    { label: 'Ver', icon: Eye, onClick: () => void navigate(`/catalog/products/${product.id}`) },
    {
      label: 'Editar',
      icon: Pencil,
      onClick: () => void navigate(`/catalog/products/${product.id}/edit`),
    },
    { label: 'Duplicar', icon: Upload, onClick: () => duplicateProduct.mutate(product.id) },
    {
      label: 'Historial',
      icon: History,
      onClick: () => void navigate(`/catalog/products/${product.id}?tab=history`),
    },
    {
      label: 'Desactivar',
      icon: Power,
      variant: 'destructive',
      separatorBefore: true,
      disabled: product.status === EProductStatus.INACTIVE,
      onClick: () => setProductToDeactivate(product),
    },
  ]

  const columns = buildProductsColumns({
    renderActions: (product) => <ActionsDropdown actions={buildActions(product)} />,
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Productos"
        description="Administra el catálogo de productos del ERP."
        actions={
          <>
            <Button variant="outline" leftIcon={<Upload className="size-4" />} onClick={() => setImportOpen(true)}>
              Importar
            </Button>
            <Button
              variant="outline"
              leftIcon={<Download className="size-4" />}
              loading={exportProducts.isPending}
              onClick={() => exportProducts.mutate(params)}
            >
              Exportar
            </Button>
            <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/catalog/products/new')}>
              Nuevo Producto
            </Button>
          </>
        }
      />

      <Content>
        {isDesktop ? (
          <DataTable
            columns={columns}
            data={data?.data ?? []}
            isLoading={isLoading}
            manualFiltering
            initialSearchValue={params.search}
            onSearchChange={(search) => setParams({ search })}
            searchPlaceholder="Buscar por nombre, SKU o código de barras..."
            filters={<ProductFilters filters={params} onChange={setParams} />}
            onRowClick={(product) => navigate(`/catalog/products/${product.id}`)}
            emptyState={{
              title: 'Aún no existen productos registrados.',
              description: 'Crea el primer producto para comenzar a construir tu catálogo.',
              action: (
                <Button onClick={() => navigate('/catalog/products/new')}>Crear primer producto</Button>
              ),
            }}
            serverPagination={{
              pageIndex: params.page - 1,
              pageSize: params.pageSize,
              pageCount: data?.meta?.totalPages ?? 0,
              totalCount: data?.meta?.total ?? 0,
              onPageIndexChange: (pageIndex) => setParams({ page: pageIndex + 1 }),
              onPageSizeChange: (pageSize) => setParams({ pageSize, page: 1 }),
            }}
          />
        ) : (
          <div className="space-y-3">
            {(data?.data ?? []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </Content>

      <ProductImportDialog open={importOpen} onOpenChange={setImportOpen} />

      <ConfirmDialog
        open={Boolean(productToDeactivate)}
        onOpenChange={(open) => !open && setProductToDeactivate(null)}
        title={`¿Desactivar "${productToDeactivate?.name}"?`}
        description="El producto dejará de estar disponible para venta. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateProduct.isPending}
        onConfirm={() => {
          if (!productToDeactivate) return
          deactivateProduct.mutate(productToDeactivate.id, {
            onSuccess: () => setProductToDeactivate(null),
          })
        }}
      />
    </div>
  )
}
