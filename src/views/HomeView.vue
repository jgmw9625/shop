<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElButton, ElEmpty, ElInput, ElPagination } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import GoodsCard from '@/views/components/GoodsCard.vue'
import GoodsCardSkeleton from '@/views/components/GoodsCardSkeleton.vue'
import GoodsDialog from '@/views/components/GoodsDialog.vue'
import type { Goods } from '@/entities'
import { PAGE_SIZE, useGoodsList } from '@/views/composables/use-goods-list'
import { getPlaceholderImage } from '@/use-cases/goods/get-placeholder-image'

const {
  keyword,
  page,
  total,
  goodsList,
  isLoading,
  hasError,
  load,
  search,
  changePage,
} = useGoodsList()

// 清單與載入骨架共用。欄數與卡片寬度：手機 1 欄 200px；768 起 2 欄、1024 起 3 欄、1440 起 4 欄，皆 300px
const GRID_CLASS =
  'grid grid-cols-[300px] justify-center gap-5 md:grid-cols-[repeat(2,300px)] lg:grid-cols-[repeat(3,300px)] 3xl:grid-cols-[repeat(4,300px)]'

// 關閉時保留 selected，彈窗淡出過程內容才不會消失
const selected = ref<Goods | null>(null)
const isDialogOpen = ref(false)

const openGoods = (goods: Goods) => {
  selected.value = goods
  isDialogOpen.value = true
}

onMounted(load)
</script>

<template lang="pug">
div(class='flex flex-col gap-6')
  //- 固定在頁首下方（頁首高 57px）；底色蓋住捲過的商品
  div(class='sticky top-14.25 z-10 -mt-6 bg-yolk-50 py-3')
    form(class='mx-auto w-full max-w-2xl', role='search', @submit.prevent='search')
      el-input(
        v-model='keyword',
        size='large',
        placeholder='搜尋商品',
        aria-label='搜尋商品',
        maxlength='200',
        clearable,
        @clear='search'
      )
        template(#append)
          el-button(native-type='submit', :icon='Search', aria-label='搜尋')

  ul(
    v-if='isLoading',
    :class='GRID_CLASS',
    aria-busy='true',
    aria-label='商品載入中'
  )
    li(v-for='index in PAGE_SIZE', :key='index')
      goods-card-skeleton
  el-empty(v-else-if='hasError', description='商品載入失敗')
    el-button(type='primary', @click='load') 重試
  el-empty(v-else-if='goodsList.length === 0', description='目前沒有符合的商品')

  ul(v-else, :class='GRID_CLASS')
    li(v-for='goods in goodsList', :key='goods.id')
      goods-card(
        :src='goods.imageUrl ?? getPlaceholderImage(goods.name)',
        :name='goods.name',
        :price='goods.price',
        :is-sold-out='goods.isSoldOut',
        @select='openGoods(goods)'
      )

  el-pagination(
    v-if='!isLoading && !hasError',
    :current-page='page',
    :page-size='PAGE_SIZE',
    :total='total',
    layout='prev, pager, next',
    class='justify-center',
    hide-on-single-page,
    @current-change='changePage'
  )

  goods-dialog(v-model='isDialogOpen', :goods='selected')
</template>
