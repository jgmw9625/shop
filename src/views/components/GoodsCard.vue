<script setup lang="ts">
import { ElIcon } from 'element-plus'
import { Star } from '@element-plus/icons-vue'
import { formatPrice } from '@/use-cases/format-price'

// 寬度不在元件內設定，由父層決定
defineProps<{
  src: string
  name: string
  price: number
}>()
</script>

<template lang="pug">
article(class='relative flex w-full flex-col gap-1')
  img(
    :src='src',
    :alt='name',
    loading='lazy',
    class='block aspect-square w-full rounded-lg object-cover'
  )
  h3(class='line-clamp-2') {{ name }}
  p(class='text-lg font-bold text-yolk-700') {{ formatPrice(price) }}

  //- 尚未關注：空心星星（關注功能未串接，點擊暫無作用）
  button(
    type='button',
    class='absolute top-2 right-2 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/80 text-yolk-700 hover:bg-white',
    :aria-label='`關注 ${name}`',
    aria-pressed='false'
  )
    el-icon(:size='20', aria-hidden='true')
      Star
</template>
