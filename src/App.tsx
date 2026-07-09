import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'

import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import { router } from '@/router'
import { queryClient } from '@/services/query-client'
import { useTheme } from '@/shared/hooks'

function App() {
  const { resolvedTheme } = useTheme()

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RouterProvider router={router} />
        <Toaster theme={resolvedTheme} richColors closeButton />
      </TooltipProvider>
    </QueryClientProvider>
  )
}

export default App
