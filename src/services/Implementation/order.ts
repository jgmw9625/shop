import type { CreateOrderResponse, IOrderService } from '../order'
import { request, type ApiResponse } from '../utils/fetch-request'

export class OrderService implements IOrderService {
  createOrder: IOrderService['createOrder'] = async (params) => {
    const res = await request<ApiResponse<CreateOrderResponse>>('/orders', {
      method: 'POST',
      body: JSON.stringify(params),
      auth: true,
    })
    return res.data
  }
}

export const orderService: IOrderService = new OrderService()
