import {
  PRODUCT_STATUS_OPTIONS,
  PRODUCT_STOCK_FILTER_OPTIONS,
} from '@/modules/products/constants/product.constants'
import { useBrands, useCategories } from '@/modules/products/hooks'
import type { IListProductsParams } from '@/modules/products/services/product.service'
import type { EProductStatus, IProductFilters } from '@/modules/products/types/product.types'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export interface ProductFiltersProps {
  filters: IListProductsParams
  onChange: (patch: Partial<IProductFilters>) => void
}

const ALL_VALUE = 'all'

/** Filter bar for the products listing (FADS-006 §7): Categoría, Marca, Estado, Stock. */
export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  const { data: categories = [] } = useCategories()
  const { data: brands = [] } = useBrands()

  return (
    <>
      <Select
        value={filters.categoryId ?? ALL_VALUE}
        onValueChange={(value) => onChange({ categoryId: value === ALL_VALUE ? null : value })}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Categoría" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todas las categorías</SelectItem>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.brandId ?? ALL_VALUE}
        onValueChange={(value) => onChange({ brandId: value === ALL_VALUE ? null : value })}
      >
        <SelectTrigger className="w-44">
          <SelectValue placeholder="Marca" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todas las marcas</SelectItem>
          {brands.map((brand) => (
            <SelectItem key={brand.id} value={brand.id}>
              {brand.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.status ?? ALL_VALUE}
        onValueChange={(value) =>
          onChange({ status: value === ALL_VALUE ? null : (value as EProductStatus) })
        }
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Estado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL_VALUE}>Todos los estados</SelectItem>
          {PRODUCT_STATUS_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.stock}
        onValueChange={(value) => onChange({ stock: value as IProductFilters['stock'] })}
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Stock" />
        </SelectTrigger>
        <SelectContent>
          {PRODUCT_STOCK_FILTER_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )
}
