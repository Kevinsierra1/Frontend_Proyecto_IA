import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate } from 'react-router'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { usePaymentMethods, usePlaceOrder } from '@/modules/storefront/hooks'
import {
  checkoutSchema,
  type TCheckoutFormValues,
} from '@/modules/storefront/schemas/checkout.schema'
import { FULFILLMENT_TYPE_OPTIONS } from '@/modules/storefront/types/storefront.types'
import { PhoneField, RadioGroupField, SelectField, TextareaField, TextField } from '@/shared/forms/fields'
import { cartSubtotal, cartTaxes, cartTotal, useCartStore } from '@/shared/store/cart.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import { formatCurrencyCOP } from '@/utils/currency'
import { ApiError } from '@/utils/api-error'

export function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const customer = useCustomerAuthStore((state) => state.customer)
  const placeOrder = usePlaceOrder()
  const { data: paymentMethods, isLoading: isLoadingMethods } = usePaymentMethods()

  const form = useForm<TCheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fulfillmentType: 'Pickup',
      deliveryRecipientName: '',
      deliveryPhone: '',
      deliveryAddress: '',
      preferredPaymentMethod: '',
    },
  })

  const fulfillmentType = form.watch('fulfillmentType')

  if (items.length === 0) {
    return <Navigate to="/tienda/carrito" replace />
  }

  const onSubmit = (values: TCheckoutFormValues) => {
    placeOrder.mutate({
      lines: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      fulfillmentType: values.fulfillmentType,
      deliveryRecipientName: values.fulfillmentType === 'Delivery' ? values.deliveryRecipientName : null,
      deliveryPhone: values.fulfillmentType === 'Delivery' ? values.deliveryPhone : null,
      deliveryAddress: values.fulfillmentType === 'Delivery' ? values.deliveryAddress : null,
      preferredPaymentMethod: values.preferredPaymentMethod,
    })
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold text-foreground">Confirmar pedido</h1>

      {customer && (
        <p className="text-sm text-muted-foreground">
          Comprando como <span className="font-medium text-foreground">{customer.email}</span>
        </p>
      )}

      {placeOrder.isError && (
        <Alert variant="error">
          <AlertDescription>
            {placeOrder.error instanceof ApiError
              ? placeOrder.error.message
              : 'No fue posible registrar el pedido.'}
          </AlertDescription>
        </Alert>
      )}

      <Card className="gap-3 p-6">
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <span className="text-foreground">
                {item.quantity} × {item.name}
              </span>
              <span className="text-muted-foreground">
                {formatCurrencyCOP(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <Separator />

        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Subtotal</span>
          <span>{formatCurrencyCOP(cartSubtotal(items))}</span>
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>IVA</span>
          <span>{formatCurrencyCOP(cartTaxes(items))}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-base font-semibold text-foreground">
          <span>Total</span>
          <span>{formatCurrencyCOP(cartTotal(items))}</span>
        </div>
      </Card>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
          <Card className="gap-4 p-6">
            <RadioGroupField
              control={form.control}
              name="fulfillmentType"
              label="¿Cómo quieres recibir tu pedido?"
              orientation="horizontal"
              options={[...FULFILLMENT_TYPE_OPTIONS]}
            />

            {fulfillmentType === 'Delivery' && (
              <div className="space-y-4 border-t pt-4">
                <TextField
                  control={form.control}
                  name="deliveryRecipientName"
                  label="¿Quién recibe el pedido?"
                  placeholder="Nombre completo"
                  required
                />
                <PhoneField control={form.control} name="deliveryPhone" label="Teléfono de contacto" required />
                <TextareaField
                  control={form.control}
                  name="deliveryAddress"
                  label="Dirección de entrega"
                  placeholder="Calle, número, barrio, punto de referencia..."
                  required
                />
              </div>
            )}
          </Card>

          <Card className="gap-4 p-6">
            {isLoadingMethods ? (
              <Skeleton className="h-10 w-full" />
            ) : (
              <SelectField
                control={form.control}
                name="preferredPaymentMethod"
                label="Método de pago preferido"
                helperText="El pago se realiza en persona al recoger o recibir tu pedido."
                placeholder="Selecciona un método"
                options={(paymentMethods ?? []).map((method) => ({ value: method.name, label: method.name }))}
                required
              />
            )}
          </Card>

          <Alert variant="info">
            <AlertDescription>
              Tu pedido reserva el stock de inmediato. El pago se realiza en tienda al recoger o
              entregar tu compra.
            </AlertDescription>
          </Alert>

          <Button type="submit" fullWidth size="lg" loading={placeOrder.isPending}>
            {placeOrder.isPending ? 'Registrando pedido...' : 'Confirmar pedido'}
          </Button>
        </form>
      </Form>
    </div>
  )
}
