import type { IGoodsService } from '../goods'
import { request, type ApiResponse } from '../utils/fetch-request'
import type { Goods } from '@/entities'

// 後端商品資料：日期為 ISO 8601 字串
type GoodsDto = Omit<Goods, 'updatedAt'> & { updatedAt: string }

const toGoods = ({ updatedAt, ...rest }: GoodsDto): Goods => ({
  ...rest,
  updatedAt: new Date(updatedAt),
})

export class GoodsService implements IGoodsService {
  getGoodsList: IGoodsService['getGoodsList'] = async (params) => {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') search.set(key, String(value))
    }
    const res = await request<
      ApiResponse<{ items: GoodsDto[]; total: number }>
    >(`/goods?${search.toString()}`, { method: 'GET' })
    return { items: res.data.items.map(toGoods), total: res.data.total }
  }
}

export const goodsService: IGoodsService = new GoodsService()
