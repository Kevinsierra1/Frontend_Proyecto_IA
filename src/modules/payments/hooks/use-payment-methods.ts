import { useQuery } from '@tanstack/react-query'

import { paymentMethodsService } from '@/modules/payments/services/payment-methods.service'
import { paymentMethodsKeys } from '@/modules/payments/services/payments.keys'

export function usePaymentMethods() {
  return useQuery({
    queryKey: paymentMethodsKeys.list(),
    queryFn: () => paymentMethodsService.list(),
  })
}
