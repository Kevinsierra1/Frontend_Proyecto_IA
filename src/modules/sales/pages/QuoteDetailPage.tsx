import * as React from 'react'
import { useParams } from 'react-router'
import { Package, RefreshCw, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ConfirmDialog } from '@/shared/dialogs'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { QUOTE_STATUS_LABEL, QUOTE_STATUS_VARIANT } from '@/modules/sales/constants/sale.constants'
import { useConvertQuoteToSale, useQuote, useVoidQuote } from '@/modules/sales/hooks'
import { EQuoteStatus } from '@/modules/sales/types/quote.types'
import { formatCurrencyCOP } from '@/utils/currency'

export function QuoteDetailPage() {
  const { id } = useParams<{ id: string }>()

  const { data: quote, isLoading } = useQuote(id)
  const convertToSale = useConvertQuoteToSale()
  const voidQuote = useVoidQuote()
  const [confirmVoidOpen, setConfirmVoidOpen] = React.useState(false)

  if (isLoading || !quote) {
    return (
      <div className="space-y-6">
        <PageHeader title="Cotización" />
        <Content>
          <div className="grid gap-4 sm:grid-cols-3">
            <CardSkeleton className="sm:col-span-2" />
            <CardSkeleton />
          </div>
        </Content>
      </div>
    )
  }

  const canConvert = quote.status === EQuoteStatus.SENT || quote.status === EQuoteStatus.ACCEPTED
  const canVoid = quote.status !== EQuoteStatus.REJECTED && quote.status !== EQuoteStatus.EXPIRED

  return (
    <div className="space-y-6">
      <PageHeader
        title={quote.number}
        description={`Creada el ${format(new Date(quote.date), 'd MMM yyyy', { locale: es })} · Válida hasta ${format(new Date(quote.validUntil), 'd MMM yyyy', { locale: es })}`}
        actions={
          <>
            {canConvert && (
              <Button
                leftIcon={<RefreshCw className="size-4" />}
                loading={convertToSale.isPending}
                onClick={() => convertToSale.mutate(quote.id)}
              >
                Convertir en venta
              </Button>
            )}
            {canVoid && (
              <Button
                variant="danger"
                leftIcon={<XCircle className="size-4" />}
                onClick={() => setConfirmVoidOpen(true)}
              >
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
              {quote.items.length === 0 ? (
                <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
                  <Package className="size-4" />
                  Esta cotización no tiene productos.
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
                    {quote.items.map((item) => {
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
                      <TableCell className="text-right font-semibold">{formatCurrencyCOP(quote.total)}</TableCell>
                    </TableRow>
                  </TableFooter>
                </Table>
              )}
            </div>

            {quote.notes && (
              <div className="rounded-card border bg-card p-6">
                <p className="text-sm font-medium text-foreground">Observaciones</p>
                <p className="mt-1 text-sm text-muted-foreground">{quote.notes}</p>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <Card className="gap-3 py-5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Resumen</CardTitle>
                <Badge variant={QUOTE_STATUS_VARIANT[quote.status]}>{QUOTE_STATUS_LABEL[quote.status]}</Badge>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Cliente</span>
                  <span className="font-medium text-foreground">{quote.customerName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(quote.subtotal)}</span>
                </div>
                {quote.discounts > 0 && (
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Descuentos</span>
                    <span className="font-medium text-destructive">-{formatCurrencyCOP(quote.discounts)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Impuestos</span>
                  <span className="font-medium text-foreground">{formatCurrencyCOP(quote.taxes)}</span>
                </div>
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-base font-semibold text-foreground">{formatCurrencyCOP(quote.total)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={confirmVoidOpen}
        onOpenChange={setConfirmVoidOpen}
        title={`¿Anular la cotización "${quote.number}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Anular cotización"
        loading={voidQuote.isPending}
        onConfirm={() => {
          voidQuote.mutate(quote.id, { onSuccess: () => setConfirmVoidOpen(false) })
        }}
      />
    </div>
  )
}
