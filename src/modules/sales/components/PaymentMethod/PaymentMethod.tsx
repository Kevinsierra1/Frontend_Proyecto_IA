import { PAYMENT_METHOD_ICON, PAYMENT_METHOD_LABEL } from '@/modules/sales/constants/sale.constants'
import type { EPaymentMethod } from '@/modules/sales/types/sale.types'
import { cn } from '@/lib/utils'

export interface PaymentMethodProps {
  method: EPaymentMethod
  selected?: boolean
  onSelect: (method: EPaymentMethod) => void
  className?: string
}

/**
 * Selectable payment-method chip used inside `PaymentPanel` (FDS-006 §9).
 */
export function PaymentMethod({ method, selected, onSelect, className }: PaymentMethodProps) {
  const Icon = PAYMENT_METHOD_ICON[method]

  return (
    <button
      type="button"
      onClick={() => onSelect(method)}
      aria-pressed={selected}
      className={cn(
        'flex flex-col items-center gap-1.5 rounded-card border px-3 py-3 text-center transition-colors duration-150',
        selected
          ? 'border-primary bg-primary/5 text-primary'
          : 'border-border text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        className,
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
      <span className="text-xs font-medium">{PAYMENT_METHOD_LABEL[method]}</span>
    </button>
  )
}
