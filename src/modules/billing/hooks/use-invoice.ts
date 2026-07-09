import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { invoicesService } from '@/modules/billing/services/invoices.service'
import { invoicesKeys } from '@/modules/billing/services/billing.keys'
import type { TResendInvoiceFormValues } from '@/modules/billing/schemas/resend-invoice.schema'
import { notify } from '@/shared/utils/notify'
import { downloadBlob } from '@/utils/download-blob'

export function useInvoice(id: string | undefined) {
  return useQuery({
    queryKey: invoicesKeys.detail(id ?? ''),
    queryFn: () => invoicesService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useVoidInvoice() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => invoicesService.void(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: invoicesKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: invoicesKeys.detail(id) })
      notify.success('Factura anulada correctamente.')
    },
  })
}

export function useResendInvoice(id: string) {
  return useMutation({
    mutationFn: (values: TResendInvoiceFormValues) => invoicesService.resend(id, values),
    onSuccess: () => {
      notify.success('Factura reenviada correctamente.')
    },
  })
}

export function useDownloadInvoicePdf() {
  return useMutation({
    mutationFn: ({ id }: { id: string; number: string }) => invoicesService.downloadPdf(id),
    onSuccess: (blob, { number }) => {
      downloadBlob(blob, `factura-${number}.pdf`)
    },
  })
}
