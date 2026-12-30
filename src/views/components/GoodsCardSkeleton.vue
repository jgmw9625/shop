<script setup lang="ts">
import { ElSkeleton, ElSkeletonItem } from 'element-plus'
</script>

<template lang="pug">
//- 版面比照 GoodsCard，改卡片時要一起改；寬度同樣由父層決定
el-skeleton(animated, aria-hidden='true')
  template(#template)
    div(class='relative flex w-full flex-col gap-1')
      el-skeleton-item(
        variant='rect',
        class='aspect-square h-auto! w-full! rounded-lg!'
      )
      div(
        class='absolute top-2 right-2 flex size-9 items-center justify-center rounded-full bg-white/80'
      )
        el-skeleton-item(variant='circle', class='size-5!')
      div(class='flex h-6 items-center')
        el-skeleton-item(variant='text', class='w-2/3!')
      div(class='flex h-7 items-center')
        el-skeleton-item(variant='text', class='h-5! w-1/4!')
</template>
