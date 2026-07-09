export interface IAuthUser {
  id: string
  fullName: string
  email: string
  role: string
  permissions: string[]
  avatarUrl?: string
}

export interface IAuthTokens {
  accessToken: string
  refreshToken: string
}

export interface IAuthSession extends IAuthTokens {
  user: IAuthUser
}

export interface ILoginCredentials {
  email: string
  password: string
  rememberMe: boolean
}

export interface IForgotPasswordPayload {
  email: string
}

export interface IResetPasswordPayload {
  token: string
  password: string
}
