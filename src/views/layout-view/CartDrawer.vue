<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElButton, ElDrawer, ElEmpty, ElInputNumber } from 'element-plus'
import { Delete } from '@element-plus/icons-vue'
import { useCartStore } from '@/stores/cart'
import { MAX_QUANTITY } from '@/use-cases/cart/get-quantity-limit-reason'
import { formatPrice } from '@/use-cases/format-price'
import { getPlaceholderImage } from '@/use-cases/goods/get-placeholder-image'

const isOpen = defineModel<boolean>({ required: true })

const cart = useCartStore()
const router = useRouter()

const checkout = () => {
  isOpen.value = false
  void router.push({ name: 'checkout' })
}
</script>

<template lang="pug">
el-drawer(v-model='isOpen', title='購物車', size='min(100vw, 400px)')
  el-empty(v-if='cart.items.length === 0', description='購物車是空的')

  ul(v-else, class='flex flex-col gap-4')
    li(v-for='item in cart.items', :key='item.goodsId', class='flex gap-3')
      img(
        :src='item.imageUrl ?? getPlaceholderImage(item.name)',
        :alt='item.name',
        class='size-20 shrink-0 rounded-lg object-cover'
      )
      div(class='flex min-w-0 flex-1 flex-col gap-1')
        p(class='truncate') {{ item.name }}
        p(class='font-bold text-yolk-700') {{ formatPrice(item.price) }}
        div(class='flex items-center justify-between')
          el-input-number(
            size='small',
            :model-value='item.quantity',
            :min='1',
            :max='MAX_QUANTITY',
            :precision='0',
            :aria-label='`${item.name} 數量`',
            @change='(value) => cart.setQuantity(item.goodsId, value ?? 1)'
          )
          el-button(
            text,
            :icon='Delete',
            :aria-label='`移除 ${item.name}`',
            @click='cart.remove(item.goodsId)'
          )

  template(v-if='cart.items.length > 0', #footer)
    div(class='flex flex-col gap-3 text-left')
      p(class='flex justify-between text-lg font-bold')
        span 預估金額
        span(class='text-yolk-700') {{ formatPrice(cart.totalAmount) }}
      el-button(type='primary', size='large', class='w-full', @click='checkout') 下單
</template>
