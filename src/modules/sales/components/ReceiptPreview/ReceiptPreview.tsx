import { CheckCircle2, Download, Mail, Printer, RotateCcw } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PAYMENT_METHOD_LABEL } from '@/modules/sales/constants/sale.constants'
import type { ISaleReceipt } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP } from '@/utils/currency'
import { cn } from '@/lib/utils'

export interface ReceiptPreviewProps {
  receipt: ISaleReceipt
  onPrint?: () => void
  onDownloadPdf?: () => void
  onEmail?: () => void
  onNewSale?: () => void
  className?: string
}

/**
 * Post-sale confirmation and comprobante preview (FDS-006 §11).
 */
export function ReceiptPreview({ receipt, onPrint, onDownloadPdf, onEmail, onNewSale, className }: ReceiptPreviewProps) {
  return (
    <div className={cn('flex flex-col items-center gap-4 text-center', className)}>
      <div className="flex size-14 items-center justify-center rounded-full bg-success/10 text-success">
        <CheckCircle2 className="size-7" />
      </div>
      <div>
        <p className="text-lg font-semibold text-foreground">Venta registrada</p>
        <p className="text-sm text-muted-foreground">Factura {receipt.number}</p>
      </div>

      <div className="w-full rounded-card border bg-card p-4 text-left font-mono text-xs shadow-card">
        <div className="space-y-0.5 text-muted-foreground">
          <p>Fecha: {format(new Date(receipt.date), "d 'de' MMMM yyyy, HH:mm", { locale: es })}</p>
          <p>Cliente: {receipt.customerName}</p>
          <p>Cajero: {receipt.cashierName}</p>
        </div>

        <Separator className="my-2" />

        <div className="space-y-1">
          {receipt.lines.map((line) => {
            const lineTotal = line.quantity * line.unitPrice * (1 - line.discount / 100)
            return (
              <div key={line.id} className="flex justify-between gap-2">
                <span className="truncate text-foreground">
                  {line.quantity}x {line.productName}
                </span>
                <span className="shrink-0 tabular-nums text-foreground">{formatCurrencyCOP(lineTotal)}</span>
              </div>
            )
          })}
        </div>

        <Separator className="my-2" />

        <div className="space-y-1 text-muted-foreground">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatCurrencyCOP(receipt.subtotal)}</span>
          </div>
          {receipt.discounts > 0 && (
            <div className="flex justify-between">
              <span>Descuentos</span>
              <span className="tabular-nums">-{formatCurrencyCOP(receipt.discounts)}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Impuestos</span>
            <span className="tabular-nums">{formatCurrencyCOP(receipt.taxes)}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold text-foreground">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrencyCOP(receipt.total)}</span>
          </div>
        </div>

        <Separator className="my-2" />

        <div className="space-y-1 text-muted-foreground">
          {receipt.payments.map((payment) => (
            <div key={payment.id} className="flex justify-between">
              <span>{PAYMENT_METHOD_LABEL[payment.method]}</span>
              <span className="tabular-nums">{formatCurrencyCOP(payment.amount)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid w-full grid-cols-3 gap-2">
        <Button type="button" variant="outline" leftIcon={<Printer className="size-4" />} onClick={onPrint}>
          Imprimir
        </Button>
        <Button type="button" variant="outline" leftIcon={<Download className="size-4" />} onClick={onDownloadPdf}>
          PDF
        </Button>
        <Button type="button" variant="outline" leftIcon={<Mail className="size-4" />} onClick={onEmail}>
          Enviar
        </Button>
      </div>

      <Button type="button" fullWidth leftIcon={<RotateCcw className="size-4" />} onClick={onNewSale}>
        Nueva venta
      </Button>
    </div>
  )
}
