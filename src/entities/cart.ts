export type CartItem = {
  goodsId: number
  name: string
  // 加入當下的單價，只供預估；實際金額由後端計算
  price: number
  imageUrl: string | null
  quantity: number
}
