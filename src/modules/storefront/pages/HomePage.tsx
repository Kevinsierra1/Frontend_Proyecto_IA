import * as React from 'react'
import { Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useDebounce } from '@/shared/hooks'
import { ProductCard, RecentOrdersWidget } from '@/modules/storefront/components'
import { useStorefrontCategories, useStorefrontProducts } from '@/modules/storefront/hooks'

export function HomePage() {
  const [search, setSearch] = React.useState('')
  const debouncedSearch = useDebounce(search, 300)

  const { data: products, isLoading } = useStorefrontProducts(debouncedSearch || undefined)
  const { data: categories } = useStorefrontCategories()

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">Nuestro catálogo</h1>
        <p className="text-sm text-muted-foreground">
          Encuentra tus licores favoritos y agrégalos al carrito. Solo necesitas iniciar sesión al
          momento de pagar.
        </p>
      </div>

      <RecentOrdersWidget />

      <div className="relative mx-auto max-w-xl">
        <Search
          className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar productos..."
          className="pl-9"
        />
      </div>

      {categories && categories.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <span
              key={category.id}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {category.name}
            </span>
          ))}
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="aspect-[3/4] w-full" />
          ))}
        </div>
      ) : products && products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No encontramos productos que coincidan con tu búsqueda.
        </p>
      )}
    </div>
  )
}
