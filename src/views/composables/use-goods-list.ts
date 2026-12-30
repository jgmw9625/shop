import { ref, shallowRef } from 'vue'
import { goodsService } from '@/services'
import type { Goods } from '@/entities'

export const PAGE_SIZE = 12

/** 商品列表：關鍵字搜尋與分頁 */
export const useGoodsList = () => {
  // 輸入框的內容；按下搜尋後才套用到 appliedName，換頁沿用已套用的條件
  const keyword = ref('')
  let appliedName = ''

  const page = ref(1)
  const total = ref(0)
  const goodsList = shallowRef<Goods[]>([])
  const isLoading = ref(true)
  const hasError = ref(false)

  // 只採用最後一次請求的結果，避免舊結果較晚回來蓋掉新結果
  let latestRequestId = 0

  const load = async () => {
    const requestId = ++latestRequestId
    isLoading.value = true
    hasError.value = false
    try {
      const result = await goodsService.getGoodsList({
        page: page.value,
        pageSize: PAGE_SIZE,
        name: appliedName || undefined,
      })
      if (requestId !== latestRequestId) return
      goodsList.value = result.items
      total.value = result.total
    } catch {
      if (requestId === latestRequestId) hasError.value = true
    } finally {
      if (requestId === latestRequestId) isLoading.value = false
    }
  }

  const search = () => {
    appliedName = keyword.value.trim()
    page.value = 1
    return load()
  }

  const changePage = (next: number) => {
    page.value = next
    window.scrollTo({ top: 0 })
    return load()
  }

  return {
    keyword,
    page,
    total,
    goodsList,
    isLoading,
    hasError,
    load,
    search,
    changePage,
  }
}
