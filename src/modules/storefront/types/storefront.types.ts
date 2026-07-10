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

export interface IPlaceOrderLine {
  productId: string
  quantity: number
}

export interface IPlaceOrderPayload {
  lines: IPlaceOrderLine[]
}

export interface IPlaceOrderResponse {
  saleId: string
  saleNumber: string
  status: string
  total: number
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
}
