export type Goods = {
  id: number
  name: string
  // 新台幣，整數
  price: number
  // Cloudinary 圖片網址，未上傳為 null
  imageUrl: string | null
  isSoldOut: boolean
  updatedAt: Date
}
