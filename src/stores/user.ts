import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useEventListener } from '@vueuse/core'
import type { Member } from '@/entities'
import { credentialService } from '@/services'
import type { LoginParams } from '@/services/credential'
import {
  AUTH_TOKEN_KEY,
  onAuthExpired,
  tokenStorage,
} from '@/services/utils/token-storage'

export const useUserStore = defineStore('user', () => {
  const member = ref<Member | null | undefined>()

  const fetchMember = async () => {
    if (!tokenStorage.getAuthToken()) {
      member.value = null
      return
    }
    try {
      member.value = await credentialService.getUserInfo()
    } catch {
      // 登入失效時 request 會清掉 token；連線失敗則保留 token，下次再試
      member.value = null
    }
  }

  const login = async (params: LoginParams) => {
    await credentialService.login(params)
    await fetchMember()
  }

  const logout = async () => {
    await credentialService.logout()
    member.value = null
  }

  onAuthExpired(() => {
    member.value = null
  })

  // 其他分頁登入或登出時同步
  useEventListener(window, 'storage', (event: StorageEvent) => {
    if (event.key !== AUTH_TOKEN_KEY) return
    tokenStorage.setAccessToken(null)
    void fetchMember()
  })

  void fetchMember()

  return { member, login, logout }
})
