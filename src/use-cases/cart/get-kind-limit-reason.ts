// 與後端下單限制一致：一張訂單最多 20 種商品
export const MAX_KINDS = 20

/** 購物車種類已滿時不能加入新商品（車內已有的仍可加數量）；可加入時回傳 null */
export const getKindLimitReason = (
  inCart: number,
  kindCount: number,
): string | null =>
  inCart === 0 && kindCount >= MAX_KINDS
    ? `購物車最多 ${MAX_KINDS} 種商品`
    : null
