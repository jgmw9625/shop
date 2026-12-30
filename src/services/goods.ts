import type { Goods } from '@/entities'

export type GetGoodsListParams = {
  page: number
  // 後端限制：最大 50
  pageSize: number
  // 名稱模糊搜尋，最多 200 字
  name?: string
  sort?: 'newest' | 'oldest' | 'price_asc' | 'price_desc'
}

export type GetGoodsListResponse = {
  items: Goods[]
  total: number
}

export type IGoodsService = {
  // 公開 API，只回傳上架中的商品
  getGoodsList(params: GetGoodsListParams): Promise<GetGoodsListResponse>
}
