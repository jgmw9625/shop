export type CreateOrderParams = {
  // 只送商品和數量，金額一律由後端計算
  items: { goodsId: number; quantity: number }[]
  pickupName: string
  pickupPhone: string
  note?: string
}

export type CreateOrderResponse = {
  orderNo: string
}

export type IOrderService = {
  // 需登入；庫存不足或商品下架回 409
  createOrder(params: CreateOrderParams): Promise<CreateOrderResponse>
}
