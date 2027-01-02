<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElBadge, ElButton, ElMessage } from 'element-plus'
import { ShoppingCart } from '@element-plus/icons-vue'
import LoginDialog from './LoginDialog.vue'
import RegisterDialog from './RegisterDialog.vue'
import CartDrawer from './CartDrawer.vue'
import { useCartStore } from '@/stores/cart'
import { useAuthDialogStore } from '@/stores/auth-dialog'
import { useUserStore } from '@/stores/user'

const user = useUserStore()
const cart = useCartStore()
const isCartOpen = ref(false)

const authDialog = useAuthDialogStore()

// 購物車需登入才能查看
const openCart = () => {
  if (user.member) isCartOpen.value = true
  else authDialog.current = 'login'
}

// 開著抽屜時登入失效或在其他分頁登出，一併收起
watch(
  () => user.member,
  (member) => {
    if (!member) isCartOpen.value = false
  }
)

const logout = async () => {
  await user.logout()
  ElMessage.success('已登出')
}
</script>

<template lang="pug">
header(class='sticky top-0 z-10 border-b border-yolk-400 bg-yolk-200')
  div(class='mx-auto flex max-w-7xl items-center justify-between px-2.5 py-3')
    router-link(:to='{ name: "home" }', class='text-xl font-bold text-yolk-900') Store
    div(class='flex items-center gap-4')
      el-badge(
        :value='cart.totalQuantity',
        :max='99',
        :hidden='!user.member || cart.totalQuantity === 0'
      )
        el-button(
          circle,
          :icon='ShoppingCart',
          aria-label='購物車',
          :loading='user.member === undefined',
          @click='openCart'
        )
      div(v-if='user.member', class='flex items-center gap-3')
        span(class='max-w-20 truncate text-sm sm:max-w-32') {{ user.member.name }}
        el-button(@click='logout') 登出
      div(v-else-if='user.member === null', class='flex')
        el-button(@click='authDialog.current = "login"') 登入
        el-button(type='primary', @click='authDialog.current = "register"') 註冊

CartDrawer(v-model='isCartOpen')

LoginDialog(
  :model-value='authDialog.current === "login"',
  @update:model-value='(isOpen) => authDialog.toggle("login", isOpen)',
  @register='authDialog.current = "register"'
)
RegisterDialog(
  :model-value='authDialog.current === "register"',
  @update:model-value='(isOpen) => authDialog.toggle("register", isOpen)',
  @login='authDialog.current = "login"'
)
</template>
