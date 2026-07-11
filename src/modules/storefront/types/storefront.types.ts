export interface IStorefrontProduct {
  id: string
  name: string
  sku: string
  barcode: string | null
  presentationName: string
  price: number
  ivaRate: number
  stock: number
  imageUrl: string | null
}

export interface IStorefrontCategory {
  id: string
  name: string
  description: string | null
}

export const CUSTOMER_DOCUMENT_TYPE_OPTIONS = [
  { value: 'CedulaCiudadania', label: 'Cédula de ciudadanía' },
  { value: 'CedulaExtranjeria', label: 'Cédula de extranjería' },
  { value: 'Pasaporte', label: 'Pasaporte' },
  { value: 'Other', label: 'Otro' },
] as const

export interface IRegisterCustomerPayload {
  documentType: string
  documentNumber: string
  firstName: string
  lastName: string
  phone?: string
  email: string
  password: string
}

export interface ILoginCustomerPayload {
  email: string
  password: string
}

export interface ICustomerAuthSession {
  customerId: string
  firstName: string
  lastName: string | null
  email: string
  accessToken: string
  accessTokenExpiresAtUtc: string
  refreshToken: string
  refreshTokenExpiresAtUtc: string
}

export interface ICustomerProfile {
  customerId: string
  firstName: string
  lastName: string | null
  email: string
}

export const FULFILLMENT_TYPE_OPTIONS = [
  { value: 'Pickup', label: 'Recoger en tienda' },
  { value: 'Delivery', label: 'Domicilio' },
] as const

export interface IPlaceOrderLine {
  productId: string
  quantity: number
}

export interface IPlaceOrderPayload {
  lines: IPlaceOrderLine[]
  fulfillmentType: string
  deliveryRecipientName?: string | null
  deliveryPhone?: string | null
  deliveryAddress?: string | null
  preferredPaymentMethod: string
}

export interface IPlaceOrderResponse {
  saleId: string
  saleNumber: string
  status: string
  total: number
  fulfillmentType: string
  deliveryAddress: string | null
  preferredPaymentMethod: string | null
}

export interface IStorefrontPaymentMethod {
  name: string
  type: string
}

export interface IOrderListItem {
  id: string
  number: string
  date: string
  customerName: string
  cashierName: string
  paymentMethod: string
  total: number
  status: string
  fulfillmentType: string
}
