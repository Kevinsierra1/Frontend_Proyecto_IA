import * as React from 'react'
import { Outlet } from 'react-router'
import { Menu } from 'lucide-react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { BottlePattern } from '@/shared/components/decorative'
import { useMediaQuery } from '@/shared/hooks'
import { Footer } from '@/shared/layout/Footer'
import { Sidebar } from '@/shared/layout/Sidebar'
import { Topbar } from '@/shared/layout/Topbar'
import { CommandPalette } from '@/shared/navigation/CommandPalette'

export function DashboardLayout() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [paletteOpen, setPaletteOpen] = React.useState(false)

  return (
    <div className="flex min-h-svh bg-background">
      <BottlePattern />

      {isDesktop ? (
        <Sidebar />
      ) : (
        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetContent side="left" className="w-70 border-none p-0">
            <VisuallyHidden>
              <SheetTitle>Menú de navegación</SheetTitle>
            </VisuallyHidden>
            <Sidebar />
          </SheetContent>
        </Sheet>
      )}

      <div className="flex min-h-svh flex-1 flex-col">
        <Topbar
          onOpenCommandPalette={() => setPaletteOpen(true)}
          leftAdornment={
            !isDesktop && (
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Abrir menú"
              >
                <Menu className="size-5" />
              </Button>
            )
          }
        />

        <main className="flex-1 space-y-6 p-6">
          <Outlet />
        </main>

        <Footer />
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  )
}
