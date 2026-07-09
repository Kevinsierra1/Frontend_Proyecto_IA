import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PaymentMethod } from '@/modules/sales/components/PaymentMethod'
import { PAYMENT_METHOD_LABEL } from '@/modules/sales/constants/sale.constants'
import { EPaymentMethod, type IPaymentSplit } from '@/modules/sales/types/sale.types'
import { formatCurrencyCOP, formatCurrencyDigits, parseCurrencyInput } from '@/utils/currency'
import { cn } from '@/lib/utils'

export interface PaymentPanelProps {
  total: number
  payments: IPaymentSplit[]
  onAddPayment: (method: EPaymentMethod) => void
  onUpdateAmount: (id: string, amount: number) => void
  onUpdateReference: (id: string, reference: string) => void
  onRemovePayment: (id: string) => void
  className?: string
}

/**
 * Split-payment panel for the POS (FDS-006 §9): pick one or more methods,
 * key in an amount for each, and see the remaining balance update live.
 */
export function PaymentPanel({
  total,
  payments,
  onAddPayment,
  onUpdateAmount,
  onUpdateReference,
  onRemovePayment,
  className,
}: PaymentPanelProps) {
  const paid = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const remaining = total - paid

  return (
    <div className={cn('space-y-3', className)}>
      <div className="grid grid-cols-5 gap-2">
        {Object.values(EPaymentMethod).map((method) => (
          <PaymentMethod key={method} method={method} onSelect={onAddPayment} />
        ))}
      </div>

      {payments.length > 0 && (
        <div className="space-y-2">
          {payments.map((payment) => (
            <div key={payment.id} className="flex items-center gap-2 rounded-card border p-2">
              <span className="w-24 shrink-0 truncate text-xs font-medium text-foreground">
                {PAYMENT_METHOD_LABEL[payment.method]}
              </span>
              <div className="relative flex-1">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                  $
                </span>
                <Input
                  inputMode="numeric"
                  className="h-9 pl-7"
                  value={formatCurrencyDigits(payment.amount)}
                  onChange={(event) => onUpdateAmount(payment.id, parseCurrencyInput(event.target.value))}
                />
              </div>
              {payment.method !== EPaymentMethod.CASH && (
                <Input
                  placeholder="Referencia"
                  className="h-9 w-28"
                  value={payment.reference ?? ''}
                  onChange={(event) => onUpdateReference(payment.id, event.target.value)}
                />
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                aria-label="Eliminar pago"
                onClick={() => onRemovePayment(payment.id)}
              >
                <X className="size-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <div
        className={cn(
          'flex items-center justify-between rounded-card border px-3 py-2 text-sm font-medium',
          remaining > 0 ? 'border-warning/40 bg-warning/5 text-warning' : 'border-success/40 bg-success/5 text-success',
        )}
      >
        <span>{remaining > 0 ? 'Saldo pendiente' : 'Pago completo'}</span>
        <span className="tabular-nums">{formatCurrencyCOP(Math.max(remaining, 0))}</span>
      </div>
    </div>
  )
}
