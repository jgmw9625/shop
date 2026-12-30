import type { Member } from '@/entities'

export type LoginParams = {
  email: string
  password: string
}

export type RegisterParams = LoginParams & {
  name: string
  phone: string
}

export type ICredentialService = {
  // Email 已註冊回 409。註冊不會自動登入
  register(params: RegisterParams): Promise<void>

  // 取得 7 天 authToken。帳密錯誤回 401，停權回 403
  login(params: LoginParams): Promise<void>

  getUserInfo(): Promise<Member>

  // 後端沒有登出 API，僅清除前端 token
  logout(): Promise<void>
}
