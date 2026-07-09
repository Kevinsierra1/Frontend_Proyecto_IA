import { useMutation, useQueryClient } from '@tanstack/react-query'

import { paymentMethodsService } from '@/modules/payments/services/payment-methods.service'
import { paymentMethodsKeys } from '@/modules/payments/services/payments.keys'
import type { TPaymentMethodFormValues } from '@/modules/payments/schemas/payment-method.schema'
import { notify } from '@/shared/utils/notify'

export function useCreatePaymentMethod() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TPaymentMethodFormValues) => paymentMethodsService.create(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.list() })
      notify.success('Método de pago creado correctamente.')
    },
  })
}

export function useUpdatePaymentMethod(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TPaymentMethodFormValues) => paymentMethodsService.update(id, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.list() })
      notify.success('Método de pago actualizado correctamente.')
    },
  })
}

export function useTogglePaymentMethod() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      paymentMethodsService.toggleEnabled(id, enabled),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: paymentMethodsKeys.list() })
    },
  })
}
