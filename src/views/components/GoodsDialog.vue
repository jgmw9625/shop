<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ElButton, ElDialog, ElInputNumber, ElMessage } from 'element-plus'
import type { Goods } from '@/entities'
import { useCartStore } from '@/stores/cart'
import { useUserStore } from '@/stores/user'
import { useAuthDialogStore } from '@/stores/auth-dialog'
import { formatPrice } from '@/use-cases/format-price'
import { getKindLimitReason } from '@/use-cases/cart/get-kind-limit-reason'
import {
  getQuantityLimitReason,
  MAX_QUANTITY,
} from '@/use-cases/cart/get-quantity-limit-reason'
import { getSoldOutReason } from '@/use-cases/cart/get-sold-out-reason'
import { getPlaceholderImage } from '@/use-cases/goods/get-placeholder-image'

const props = defineProps<{ goods: Goods | null }>()
const isOpen = defineModel<boolean>({ required: true })

const cart = useCartStore()
const user = useUserStore()
const authDialog = useAuthDialogStore()
const quantity = ref(1)

// 車內已有的數量要扣掉，合計不超過上限
const inCart = computed(() =>
  props.goods ? cart.quantityOf(props.goods.id) : 0,
)
const remaining = computed(() => MAX_QUANTITY - inCart.value)

// 依序檢查，顯示第一個不能加入的原因
const blockedReason = computed(
  () =>
    getSoldOutReason(props.goods) ??
    getQuantityLimitReason(inCart.value) ??
    getKindLimitReason(inCart.value, cart.items.length),
)

watch(isOpen, (value) => {
  if (value) quantity.value = 1
})

const addToCart = () => {
  if (!props.goods || blockedReason.value) return
  if (!user.member) {
    isOpen.value = false
    authDialog.current = 'login'
    return
  }
  if (!cart.add(props.goods, quantity.value)) return
  ElMessage.success('已加入購物車')
  isOpen.value = false
}
</script>

<template lang="pug">
el-dialog(v-model='isOpen', :title='goods?.name', width='min(92vw, 420px)', align-center)
  div(v-if='goods', class='flex flex-col gap-3')
    img(
      :src='goods.imageUrl ?? getPlaceholderImage(goods.name)',
      :alt='goods.name',
      class='aspect-square w-full rounded-lg object-cover'
    )
    p(class='text-xl font-bold text-yolk-700') {{ formatPrice(goods.price) }}
    div(class='flex items-center justify-between')
      span 數量
      el-input-number(
        v-model='quantity',
        :min='1',
        :max='Math.max(remaining, 1)',
        :precision='0',
        :value-on-clear='1',
        :disabled='blockedReason !== null',
        aria-label='數量'
      )
    p(v-if='inCart > 0', class='text-sm') 購物車內已有 {{ inCart }} 個

  template(#footer)
    el-button(
      type='primary',
      size='large',
      class='w-full',
      :disabled='blockedReason !== null',
      :loading='user.member === undefined',
      @click='addToCart'
    ) {{ blockedReason ?? '加入購物車' }}
</template>
