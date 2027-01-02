import type { Goods } from '@/entities'

/** 售完的商品不能加入購物車；可加入時回傳 null */
export const getSoldOutReason = (goods: Goods | null): string | null =>
  goods?.isSoldOut ? '已售完' : null
