import * as React from 'react'
import { useNavigate } from 'react-router'
import { Download, Eye, Mail, XCircle } from 'lucide-react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ConfirmDialog } from '@/shared/dialogs'
import { Combobox } from '@/shared/inputs/Combobox'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'
import { Content, PageHeader } from '@/shared/layout'
import { useMediaQuery } from '@/shared/hooks'
import { ActionsDropdown, type ActionsDropdownAction } from '@/shared/navigation/ActionsDropdown'
import { DataTable } from '@/shared/table/DataTable'
import { InvoiceCard, ResendInvoiceDialog } from '@/modules/billing/components'
import { INVOICE_STATUS_OPTIONS } from '@/modules/billing/constants/billing.constants'
import {
  useBillingCustomerOptions,
  useDownloadInvoicePdf,
  useInvoiceQueryParams,
  useInvoices,
  useVoidInvoice,
} from '@/modules/billing/hooks'
import { EInvoiceStatus, type IInvoiceListItem } from '@/modules/billing/types/invoice.types'
import { buildInvoicesColumns } from './invoices-columns'

const ALL_VALUE = 'all'

export function InvoicesListPage() {
  const navigate = useNavigate()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const { params, setParams } = useInvoiceQueryParams()
  const { data, isLoading } = useInvoices(params)

  const [customerSearch, setCustomerSearch] = React.useState('')
  const { data: customerOptions = [], isLoading: loadingCustomers } = useBillingCustomerOptions(customerSearch)

  const voidInvoice = useVoidInvoice()
  const downloadPdf = useDownloadInvoicePdf()
  const [invoiceToVoid, setInvoiceToVoid] = React.useState<IInvoiceListItem | null>(null)
  const [invoiceToResend, setInvoiceToResend] = React.useState<IInvoiceListItem | null>(null)

  const buildActions = (invoice: IInvoiceListItem): ActionsDropdownAction[] => [
    { label: 'Ver', icon: Eye, onClick: () => void navigate(`/billing/invoices/${invoice.id}`) },
    {
      label: 'Descargar PDF',
      icon: Download,
      onClick: () => downloadPdf.mutate({ id: invoice.id, number: invoice.number }),
    },
    { label: 'Reenviar', icon: Mail, onClick: () => setInvoiceToResend(invoice) },
    {
      label: 'Anular',
      icon: XCircle,
      variant: 'destructive',
      separatorBefore: true,
      disabled: invoice.status === EInvoiceStatus.VOIDED,
      onClick: () => setInvoiceToVoid(invoice),
    },
  ]

  const columns = buildInvoicesColumns({
    renderActions: (invoice) => <ActionsDropdown actions={buildActions(invoice)} />,
  })

  const filters = (
    <>
      <DateRangePicker
        value={{ from: params.dateFrom ? new Date(params.dateFrom) : null, to: params.dateTo ? new Date(params.dateTo) : null }}
        onChange={(range) =>
          setParams({
            dateFrom: range.from ? range.from.toISOString() : null,
            dateTo: range.to ? range.to.toISOString() : null,
          })
        }
        placeholder="Rango de fechas"
      />
      <Combobox
        options={customerOptions.map((option) => ({ value: option.id, label: option.name }))}
        value={params.customerId}
        onChange={(customerId) => setParams({ customerId })}
        onSearchChange={setCustomerSearch}
        loading={loadingCustomers}
        placeholder="Cliente"
        triggerClassName="w-48"
      />
      <Select
        value={params.status ?? ALL_VALUE}
        onValueChange={(value) => setParams({ status: value === ALL_VALUE ? null : (value as EInvoiceStatus) })}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
          {INVOICE_STATUS_OPTIONS.map((option) => (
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
      <PageHeader title="Facturas" description="Consulta y administra las facturas generadas desde el punto de venta." />

      <Content>
        {isDesktop ? (
          <DataTable
            columns={columns}
            data={data?.data ?? []}
            isLoading={isLoading}
            manualFiltering
            initialSearchValue={params.search}
            onSearchChange={(search) => setParams({ search })}
            searchPlaceholder="Buscar por número de factura..."
            filters={filters}
            onRowClick={(invoice) => navigate(`/billing/invoices/${invoice.id}`)}
            emptyState={{ title: 'Aún no existen facturas.', description: 'Las facturas generadas desde el POS aparecerán aquí.' }}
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
            {(data?.data ?? []).map((invoice) => (
              <InvoiceCard key={invoice.id} invoice={invoice} />
            ))}
          </div>
        )}
      </Content>

      <ConfirmDialog
        open={Boolean(invoiceToVoid)}
        onOpenChange={(open) => !open && setInvoiceToVoid(null)}
        title={`¿Anular la factura "${invoiceToVoid?.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular factura"
        loading={voidInvoice.isPending}
        onConfirm={() => {
          if (!invoiceToVoid) return
          voidInvoice.mutate(invoiceToVoid.id, { onSuccess: () => setInvoiceToVoid(null) })
        }}
      />

      {invoiceToResend && (
        <ResendInvoiceDialog
          open={Boolean(invoiceToResend)}
          onOpenChange={(open) => !open && setInvoiceToResend(null)}
          invoiceId={invoiceToResend.id}
          defaultEmail={null}
        />
      )}
    </div>
  )
}
