import type { Control } from 'react-hook-form'

import { useBrands, useCategories, useUnits } from '@/modules/products/hooks'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { NumberField, PercentageField, SelectField } from '@/shared/forms/fields'

export interface ClassificationTabProps {
  control: Control<TProductFormValues>
}

/** Tab 2 — Clasificación: Categoría, Marca, Unidad, Grado alcohólico, Volumen. Presentaciones no van
 * aquí — son un sub-recurso propio del producto (varias por producto, ej. "750ml"/"Caja x12"),
 * gestionado desde la pestaña "Presentaciones" del detalle, solo disponible una vez el producto ya
 * existe. */
export function ClassificationTab({ control }: ClassificationTabProps) {
  const { data: categories = [], isLoading: loadingCategories } = useCategories()
  const { data: brands = [], isLoading: loadingBrands } = useBrands()
  const { data: units = [], isLoading: loadingUnits } = useUnits()

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <SelectField
        control={control}
        name="categoryId"
        label="Categoría"
        required
        disabled={loadingCategories}
        options={categories.map((category) => ({ value: category.id, label: category.name }))}
      />
      <SelectField
        control={control}
        name="brandId"
        label="Marca"
        required
        disabled={loadingBrands}
        options={brands.map((brand) => ({ value: brand.id, label: brand.name }))}
      />
      <SelectField
        control={control}
        name="unitId"
        label="Unidad"
        required
        disabled={loadingUnits}
        options={units.map((unit) => ({ value: unit.id, label: unit.name }))}
      />
      <PercentageField
        control={control}
        name="alcoholPercentage"
        label="Grado alcohólico"
        helperText="Opcional — porcentaje de alcohol por volumen."
      />
      <NumberField
        control={control}
        name="volumeMilliliters"
        label="Volumen (ml)"
        helperText="Opcional — contenido neto en mililitros."
      />
    </div>
  )
}
