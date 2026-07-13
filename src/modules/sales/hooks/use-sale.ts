import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { salesService } from '@/modules/sales/services/sales.service'
import { salesKeys } from '@/modules/sales/services/sales.keys'
import { PAYMENT_METHOD_BACKEND_CODE } from '@/modules/sales/constants/sale.constants'
import type { TSaleReturnFormValues } from '@/modules/sales/schemas/sale-return.schema'
import type { IPaymentSplit } from '@/modules/sales/types/sale.types'
import { notify } from '@/shared/utils/notify'

export function useSale(id: string | undefined) {
  return useQuery({
    queryKey: salesKeys.detail(id ?? ''),
    queryFn: () => salesService.getSaleById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useSaleHistory(id: string | undefined) {
  return useQuery({
    queryKey: salesKeys.history(id ?? ''),
    queryFn: () => salesService.getSaleHistory(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useVoidSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => salesService.voidSale(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['sales', 'list'] })
      await queryClient.invalidateQueries({ queryKey: salesKeys.detail(id) })
      notify.success('Venta anulada correctamente.')
    },
  })
}

export interface IConfirmAndCollectPayload {
  saleId: string
  payments: IPaymentSplit[]
}

// Mirrors CheckoutHandler's own sequencing (confirm, then one RegisterPaymentCommand per split) —
// the only way today to move an online/chatbot order past "InventoryReserved", since neither
// POST /sales/{id}/confirm nor POST /payments had any frontend caller before this.
export function useConfirmAndCollectSale() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ saleId, payments }: IConfirmAndCollectPayload) => {
      const { invoiceId } = await salesService.confirmSale(saleId)
      if (!invoiceId) return

      for (const [index, payment] of payments.entries()) {
        await salesService.registerPayment({
          paymentNumber: `PAY-${Date.now()}-${index}`,
          paymentMethod: PAYMENT_METHOD_BACKEND_CODE[payment.method],
          paymentDate: new Date().toISOString(),
          reference: payment.reference,
          applications: [{ invoiceId, appliedAmount: payment.amount }],
        })
      }
    },
    onSuccess: async (_data, { saleId }) => {
      await queryClient.invalidateQueries({ queryKey: ['sales', 'list'] })
      await queryClient.invalidateQueries({ queryKey: salesKeys.detail(saleId) })
      notify.success('Venta confirmada y pago registrado correctamente.')
    },
  })
}

export function useCreateSaleReturn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TSaleReturnFormValues) => salesService.createReturn(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['sales'] })
      await queryClient.invalidateQueries({ queryKey: ['inventory'] })
      notify.success('Devolución registrada correctamente.')
    },
  })
}
