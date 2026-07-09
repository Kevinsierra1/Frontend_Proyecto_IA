import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { settingsService } from '@/modules/administration/services/settings.service'
import { settingsKeys } from '@/modules/administration/services/admin.keys'
import type { TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { notify } from '@/shared/utils/notify'

export function useSettings() {
  return useQuery({
    queryKey: settingsKeys.all,
    queryFn: () => settingsService.get(),
  })
}

export function useUpdateSettings() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (values: TSettingsFormValues) => settingsService.update(values),
    onSuccess: (settings) => {
      queryClient.setQueryData(settingsKeys.all, settings)
      notify.success('Configuración actualizada correctamente.')
    },
  })
}
