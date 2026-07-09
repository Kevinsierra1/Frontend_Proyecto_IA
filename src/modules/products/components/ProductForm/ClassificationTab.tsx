import type { Control } from 'react-hook-form'

import { LIQUOR_TYPE_OPTIONS } from '@/modules/products/constants/product.constants'
import { useBrands, useCategories, usePresentations, useUnits } from '@/modules/products/hooks'
import type { TProductFormValues } from '@/modules/products/schemas/product.schema'
import { SelectField } from '@/shared/forms/fields'

export interface ClassificationTabProps {
  control: Control<TProductFormValues>
}

/** Tab 2 — Clasificación (FDS-003 §6): Categoría, Marca, Tipo Licor, Presentación, Unidad. */
export function ClassificationTab({ control }: ClassificationTabProps) {
  const { data: categories = [], isLoading: loadingCategories } = useCategories()
  const { data: brands = [], isLoading: loadingBrands } = useBrands()
  const { data: presentations = [], isLoading: loadingPresentations } = usePresentations()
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
        name="liquorType"
        label="Tipo de licor"
        required
        options={LIQUOR_TYPE_OPTIONS}
      />
      <SelectField
        control={control}
        name="presentationId"
        label="Presentación"
        required
        disabled={loadingPresentations}
        options={presentations.map((presentation) => ({
          value: presentation.id,
          label: presentation.name,
        }))}
      />
      <SelectField
        control={control}
        name="unitId"
        label="Unidad"
        required
        disabled={loadingUnits}
        options={units.map((unit) => ({ value: unit.id, label: unit.name }))}
      />
    </div>
  )
}
