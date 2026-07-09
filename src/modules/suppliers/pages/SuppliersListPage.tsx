import * as React from 'react'
import { useNavigate } from 'react-router'
import { Eye, Pencil, Plus, Power } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { SupplierCard } from '@/shared/components/data-display'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { DataTable } from '@/shared/table/DataTable'
import { SUPPLIER_STATUS_LABEL, SUPPLIER_STATUS_OPTIONS, SUPPLIER_STATUS_VARIANT } from '@/modules/suppliers/constants/supplier.constants'
import { useDeactivateSupplier, useSupplierQueryParams, useSuppliers } from '@/modules/suppliers/hooks'
import { ESupplierStatus, type ISupplierListItem } from '@/modules/suppliers/types/supplier.types'
import { buildSuppliersColumns } from './suppliers-columns'

const ALL_VALUE = 'all'

export function SuppliersListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useSupplierQueryParams()
  const { data, isLoading } = useSuppliers(params)

  const deactivateSupplier = useDeactivateSupplier()
  const [supplierToDeactivate, setSupplierToDeactivate] = React.useState<ISupplierListItem | null>(null)

  const buildActions = (supplier: ISupplierListItem): ActionsDropdownAction[] => [
    { label: 'Ver', icon: Eye, onClick: () => void navigate(`/suppliers/${supplier.id}`) },
    { label: 'Editar', icon: Pencil, onClick: () => void navigate(`/suppliers/${supplier.id}/edit`) },
    {
      label: 'Desactivar',
      icon: Power,
      variant: 'destructive',
      separatorBefore: true,
      disabled: supplier.status === ESupplierStatus.INACTIVE,
      onClick: () => setSupplierToDeactivate(supplier),
    },
  ]

  const columns = buildSuppliersColumns({
    renderActions: (supplier) => <ActionsDropdown actions={buildActions(supplier)} />,
  })

  const filters = (
    <>
      <Input
        value={params.city ?? ''}
        onChange={(event) => setParams({ city: event.target.value })}
        placeholder="Ciudad"
        className="h-9 w-40"
      />
      <DateRangePicker
        value={{
          from: params.registeredFrom ? new Date(params.registeredFrom) : null,
          to: params.registeredTo ? new Date(params.registeredTo) : null,
        }}
        onChange={(range) =>
          setParams({
            registeredFrom: range.from ? range.from.toISOString() : null,
            registeredTo: range.to ? range.to.toISOString() : null,
          })
        }
        placeholder="Fecha de registro"
      />
      <Select
        value={params.status ?? ALL_VALUE}
        onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as ESupplierStatus) })}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
          {SUPPLIER_STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Proveedores"
        description="Administra la información y el historial comercial de tus proveedores."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/suppliers/new')}>
            Nuevo Proveedor
          </Button>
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
            searchPlaceholder="Buscar por nombre o NIT..."
            filters={filters}
            onRowClick={(supplier) => navigate(`/suppliers/${supplier.id}`)}
            emptyState={{
              title: 'Aún no existen proveedores registrados.',
              description: 'Crea el primer proveedor para comenzar a registrar compras.',
              action: <Button onClick={() => navigate('/suppliers/new')}>Crear primer proveedor</Button>,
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
            {(data?.data ?? []).map((supplier) => (
              <SupplierCard
                key={supplier.id}
                id={supplier.id}
                name={supplier.name}
                nit={supplier.nit}
                phone={supplier.phone ?? undefined}
                purchaseCount={supplier.purchaseCount}
                status={{ label: SUPPLIER_STATUS_LABEL[supplier.status], variant: SUPPLIER_STATUS_VARIANT[supplier.status] }}
              />
            ))}
          </div>
        )}
      </Content>

      <ConfirmDialog
        open={Boolean(supplierToDeactivate)}
        onOpenChange={(open) => !open && setSupplierToDeactivate(null)}
        title={`¿Desactivar a "${supplierToDeactivate?.name}"?`}
        description="El proveedor dejará de estar disponible para nuevas compras. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateSupplier.isPending}
        onConfirm={() => {
          if (!supplierToDeactivate) return
          deactivateSupplier.mutate(supplierToDeactivate.id, { onSuccess: () => setSupplierToDeactivate(null) })
        }}
      />
    </div>
  )
}
