import { ref } from 'vue'
import { defineStore } from 'pinia'

// 登入／註冊彈窗的開關，讓任何元件都能要求使用者登入。一次只開一個
export const useAuthDialogStore = defineStore('auth-dialog', () => {
  const current = ref<'login' | 'register' | null>(null)

  const toggle = (name: 'login' | 'register', isOpen: boolean) => {
    if (isOpen) current.value = name
    else if (current.value === name) current.value = null
  }

  return { current, toggle }
})
