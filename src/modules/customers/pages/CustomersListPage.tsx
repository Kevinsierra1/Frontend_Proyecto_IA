import * as React from 'react'
import { useNavigate } from 'react-router'
import { Eye, Pencil, Plus, Power } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { DataTable } from '@/shared/table/DataTable'
import { CustomerCard } from '@/modules/customers/components'
import { CUSTOMER_STATUS_OPTIONS } from '@/modules/customers/constants/customer.constants'
import { useCustomerQueryParams, useCustomers, useDeactivateCustomer } from '@/modules/customers/hooks'
import { ECustomerStatus, type ICustomerListItem } from '@/modules/customers/types/customer.types'
import { buildCustomersColumns } from './customers-columns'

const ALL_VALUE = 'all'
const FREQUENT_VALUE = 'frequent'
const REGULAR_VALUE = 'regular'

export function CustomersListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useCustomerQueryParams()
  const { data, isLoading } = useCustomers(params)

  const deactivateCustomer = useDeactivateCustomer()
  const [customerToDeactivate, setCustomerToDeactivate] = React.useState<ICustomerListItem | null>(null)

  const buildActions = (customer: ICustomerListItem): ActionsDropdownAction[] => [
    { label: 'Ver', icon: Eye, onClick: () => void navigate(`/customers/${customer.id}`) },
    { label: 'Editar', icon: Pencil, onClick: () => void navigate(`/customers/${customer.id}/edit`) },
    {
      label: 'Desactivar',
      icon: Power,
      variant: 'destructive',
      separatorBefore: true,
      disabled: customer.status === ECustomerStatus.INACTIVE,
      onClick: () => setCustomerToDeactivate(customer),
    },
  ]

  const columns = buildCustomersColumns({
    renderActions: (customer) => <ActionsDropdown actions={buildActions(customer)} />,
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
        value={params.isFrequent === null ? ALL_VALUE : params.isFrequent ? FREQUENT_VALUE : REGULAR_VALUE}
        onValueChange={(value) =>
          setParams({ isFrequent: value === ALL_VALUE ? null : value === FREQUENT_VALUE })
        }
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Tipo de cliente" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todos los clientes</SelectItem>
          <SelectItem value={FREQUENT_VALUE}>Frecuentes</SelectItem>
          <SelectItem value={REGULAR_VALUE}>Regulares</SelectItem>
        </SelectContent>
      </Select>
      <Select
        value={params.status ?? ALL_VALUE}
        onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as ECustomerStatus) })}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
          {CUSTOMER_STATUS_OPTIONS.map((option) => (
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
        title="Clientes"
        description="Administra la información y el historial comercial de tus clientes."
        actions={
          <Button leftIcon={<Plus className="size-4" />} onClick={() => navigate('/customers/new')}>
            Nuevo Cliente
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
            searchPlaceholder="Buscar por nombre o documento..."
            filters={filters}
            onRowClick={(customer) => navigate(`/customers/${customer.id}`)}
            emptyState={{
              title: 'Aún no existen clientes registrados.',
              description: 'Crea el primer cliente para comenzar a construir tu base comercial.',
              action: <Button onClick={() => navigate('/customers/new')}>Crear primer cliente</Button>,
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
            {(data?.data ?? []).map((customer) => (
              <CustomerCard key={customer.id} customer={customer} />
            ))}
          </div>
        )}
      </Content>

      <ConfirmDialog
        open={Boolean(customerToDeactivate)}
        onOpenChange={(open) => !open && setCustomerToDeactivate(null)}
        title={`¿Desactivar a "${customerToDeactivate?.fullName}"?`}
        description="El cliente dejará de estar disponible para nuevas ventas. Podrás reactivarlo más adelante."
        confirmLabel="Desactivar"
        loading={deactivateCustomer.isPending}
        onConfirm={() => {
          if (!customerToDeactivate) return
          deactivateCustomer.mutate(customerToDeactivate.id, { onSuccess: () => setCustomerToDeactivate(null) })
        }}
      />
    </div>
  )
}
