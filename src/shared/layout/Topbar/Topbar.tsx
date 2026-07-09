import type React from 'react'
import { Link } from 'react-router'
import { Bell, KeyRound, LogOut, Moon, Search, Settings, Sun, User as UserIcon } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useLogout } from '@/modules/auth/hooks/use-logout'
import { AppBreadcrumb } from '@/shared/navigation/AppBreadcrumb'
import { useTheme } from '@/shared/hooks'
import { useAuthStore } from '@/shared/store/auth.store'

function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

export interface TopbarProps {
  onOpenCommandPalette: () => void
  leftAdornment?: React.ReactNode
}

export function Topbar({ onOpenCommandPalette, leftAdornment }: TopbarProps) {
  const user = useAuthStore((state) => state.user)
  const logout = useLogout()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center gap-4 border-b bg-card px-4 sm:px-6">
      {leftAdornment}
      <AppBreadcrumb />

      <Button
        variant="outline"
        className="ml-auto hidden w-72 justify-start gap-2 text-muted-foreground sm:flex"
        onClick={onOpenCommandPalette}
      >
        <Search className="size-4" />
        <span className="flex-1 text-left">Buscar...</span>
        <kbd className="rounded-xs border bg-muted px-1.5 py-0.5 text-[10px] font-medium">Ctrl K</kbd>
      </Button>

      <div className="flex items-center gap-1 sm:ml-0 ml-auto">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Cambiar tema"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          {resolvedTheme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Notificaciones" className="relative">
              <Bell className="size-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold">Notificaciones</p>
              <Badge variant="neutral">0</Badge>
            </div>
            <p className="py-6 text-center text-sm text-muted-foreground">
              No tienes notificaciones nuevas.
            </p>
          </PopoverContent>
        </Popover>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Avatar className="size-8">
                <AvatarImage src={user?.avatarUrl} alt={user?.fullName} />
                <AvatarFallback>{user ? getInitials(user.fullName) : <UserIcon className="size-4" />}</AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <p className="truncate text-sm font-medium">{user?.fullName ?? 'Usuario'}</p>
              <p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link to="/profile">
                <UserIcon />
                Mi perfil
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/profile/security">
                <KeyRound />
                Cambiar contraseña
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/profile/preferences">
                <Settings />
                Preferencias
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => logout.mutate()}
              disabled={logout.isPending}
            >
              <LogOut />
              Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
