// 與後端下單限制一致：每種商品最多 99 個
export const MAX_QUANTITY = 99

/** 車內同一商品已達數量上限就不能再加；可加入時回傳 null */
export const getQuantityLimitReason = (inCart: number): string | null =>
  inCart >= MAX_QUANTITY ? `已達上限 ${MAX_QUANTITY} 個` : null
