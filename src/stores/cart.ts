import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'
import type { CartItem, Goods } from '@/entities'
import { useUserStore } from '@/stores/user'
import { getKindLimitReason } from '@/use-cases/cart/get-kind-limit-reason'
import { MAX_QUANTITY } from '@/use-cases/cart/get-quantity-limit-reason'

export const useCartStore = defineStore('cart', () => {
  const user = useUserStore()

  // 後端沒有購物車 API，存在本機；依會員 uuid 分開，避免其他帳號沿用。不同分頁會自動同步
  const carts = useLocalStorage<Record<string, CartItem[]>>('shop:carts', {})

  // 目前登入會員的購物車；未登入時是空的，寫入也會忽略
  const items = computed<CartItem[]>({
    get: () => (user.member ? (carts.value[user.member.uuid] ?? []) : []),
    set: (next) => {
      if (!user.member) return
      carts.value = { ...carts.value, [user.member.uuid]: next }
    },
  })

  const totalQuantity = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  )
  const totalAmount = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )

  const quantityOf = (goodsId: number) =>
    items.value.find((item) => item.goodsId === goodsId)?.quantity ?? 0

  /** 加入購物車；已在車內則累加。未登入或超過種類上限時回傳 false */
  const add = (goods: Goods, quantity: number): boolean => {
    if (!user.member) return false
    const { id: goodsId, name, price, imageUrl } = goods
    const current = quantityOf(goodsId)
    if (getKindLimitReason(current, items.value.length)) return false

    const next: CartItem = {
      goodsId,
      name,
      price,
      imageUrl,
      quantity: Math.min(current + quantity, MAX_QUANTITY),
    }
    items.value =
      current === 0
        ? [...items.value, next]
        : items.value.map((item) => (item.goodsId === goodsId ? next : item))
    return true
  }

  const setQuantity = (goodsId: number, quantity: number) => {
    items.value = items.value.map((item) =>
      item.goodsId === goodsId ? { ...item, quantity } : item,
    )
  }

  const remove = (goodsId: number) => {
    items.value = items.value.filter((item) => item.goodsId !== goodsId)
  }

  return {
    items,
    totalQuantity,
    totalAmount,
    quantityOf,
    add,
    setQuantity,
    remove,
  }
})
