import type { ICredentialService } from '../credential'
import { request, type ApiResponse } from '../utils/fetch-request'
import { tokenStorage } from '../utils/token-storage'
import type { Member } from '@/entities'

// 後端會員資料：日期為 ISO 8601 字串
type MemberDto = Omit<Member, 'createdAt'> & { createdAt: string }

const toMember = ({ createdAt, ...rest }: MemberDto): Member => ({
  ...rest,
  createdAt: new Date(createdAt),
})

export class CredentialService implements ICredentialService {
  register: ICredentialService['register'] = async (params) => {
    await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  }

  login: ICredentialService['login'] = async (params) => {
    const res = await request<ApiResponse<{ authToken: string }>>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify(params) }
    )
    tokenStorage.setAuthToken(res.data.authToken)
  }

  getUserInfo: ICredentialService['getUserInfo'] = async () => {
    const res = await request<ApiResponse<{ item: MemberDto }>>('/me', {
      method: 'GET',
      auth: true,
    })
    return toMember(res.data.item)
  }

  logout: ICredentialService['logout'] = async () => {
    tokenStorage.clear()
  }
}

export const credentialService: ICredentialService = new CredentialService()
