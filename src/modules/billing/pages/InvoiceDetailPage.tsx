import * as React from 'react'
import { Link, useParams } from 'react-router'
import { Download, Mail, Package, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDialog } from '@/shared/dialogs'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { ResendInvoiceDialog } from '@/modules/billing/components'
import { INVOICE_STATUS_LABEL, INVOICE_STATUS_VARIANT } from '@/modules/billing/constants/billing.constants'
import { useDownloadInvoicePdf, useInvoice, useVoidInvoice } from '@/modules/billing/hooks'
import { EInvoiceStatus } from '@/modules/billing/types/invoice.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>()

  const { data: invoice, isLoading } = useInvoice(id)
  const voidInvoice = useVoidInvoice()
  const downloadPdf = useDownloadInvoicePdf()

  const [confirmVoidOpen, setConfirmVoidOpen] = React.useState(false)
  const [resendOpen, setResendOpen] = React.useState(false)

  if (isLoading || !invoice) {
    return (
      <div className="space-y-6">
        <PageHeader title="Factura" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  const canVoid = invoice.status !== EInvoiceStatus.VOIDED

  return (
    <div className="space-y-6">
      <PageHeader
        title={invoice.number}
        description={`Emitida el ${format(new Date(invoice.date), "d MMM yyyy, HH:mm", { locale: es })}`}
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Download className="size-4" />}
              loading={downloadPdf.isPending}
              onClick={() => downloadPdf.mutate({ id: invoice.id, number: invoice.number })}
            >
              Descargar PDF
            </Button>
            <Button variant="outline" leftIcon={<Mail className="size-4" />} onClick={() => setResendOpen(true)}>
              Reenviar
            </Button>
            {canVoid && (
              <Button variant="danger" leftIcon={<XCircle className="size-4" />} onClick={() => setConfirmVoidOpen(true)}>
                Anular
              </Button>
            )}
          </>
        }
      />

      <Content>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-card border bg-card p-6">
              {invoice.lines.length === 0 ? (
                <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                  <Package className="size-4" />
                  Esta factura no tiene productos.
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
                    {invoice.lines.map((line) => {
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
                      <TableCell className="text-right font-semibold">{formatCurrencyCOP(invoice.total)}</TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <Card className="gap-3 py-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                <Badge variant={INVOICE_STATUS_VARIANT[invoice.status]}>{INVOICE_STATUS_LABEL[invoice.status]}</Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Cliente</span>
                  <span className="font-medium text-foreground">{invoice.customerName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Venta relacionada</span>
                  <Link to={`/sales/${invoice.saleId}`} className="font-medium text-primary hover:underline">
                    {invoice.saleNumber}
                  </Link>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(invoice.subtotal)}</span>
                </div>
                {invoice.discounts > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Descuentos</span>
                    <span className="font-medium text-destructive">-{formatCurrencyCOP(invoice.discounts)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Impuestos</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(invoice.taxes)}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-base font-semibold text-foreground">{formatCurrencyCOP(invoice.total)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmVoidOpen}
        onOpenChange={setConfirmVoidOpen}
        title={`¿Anular la factura "${invoice.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular factura"
        loading={voidInvoice.isPending}
        onConfirm={() => {
          voidInvoice.mutate(invoice.id, { onSuccess: () => setConfirmVoidOpen(false) })
        }}
      />

      <ResendInvoiceDialog open={resendOpen} onOpenChange={setResendOpen} invoiceId={invoice.id} defaultEmail={null} />
    </div>
  )
}
