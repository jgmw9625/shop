<script setup lang="ts">
import { ref } from 'vue'
import { ElButton, ElMessage } from 'element-plus'
import LoginDialog from './LoginDialog.vue'
import RegisterDialog from './RegisterDialog.vue'
import { useUserStore } from '@/stores/user'

const user = useUserStore()

// 目前開啟的彈窗，一次只開一個
const dialog = ref<'login' | 'register' | null>(null)

const toggle = (name: 'login' | 'register', isOpen: boolean) => {
  if (isOpen) dialog.value = name
  else if (dialog.value === name) dialog.value = null
}

const logout = async () => {
  await user.logout()
  ElMessage.success('已登出')
}
</script>

<template lang="pug">
header(class='sticky top-0 z-10 border-b border-yolk-400 bg-yolk-200')
  div(class='mx-auto flex max-w-7xl items-center justify-between px-2.5 py-3')
    router-link(:to='{ name: "home" }', class='text-xl font-bold text-yolk-900') Store
    div(v-if='user.member', class='flex items-center gap-3')
      span(class='max-w-32 truncate text-sm') {{ user.member.name }}
      el-button(@click='logout') 登出
    div(v-else-if='user.member === null', class='flex')
      el-button(@click='dialog = "login"') 登入
      el-button(type='primary', @click='dialog = "register"') 註冊

LoginDialog(
  :model-value='dialog === "login"',
  @update:model-value='(isOpen) => toggle("login", isOpen)',
  @register='dialog = "register"'
)
RegisterDialog(
  :model-value='dialog === "register"',
  @update:model-value='(isOpen) => toggle("register", isOpen)',
  @login='dialog = "login"'
)
</template>
