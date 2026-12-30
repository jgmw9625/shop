/** 沒有上傳圖片時的佔位圖：正方形 SVG，上面印商品名稱以便辨識 */
export const getPlaceholderImage = (name: string): string => {
  const text = name.replace(/[<>&]/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#ffefcc"/><text x="150" y="155" font-size="18" text-anchor="middle" fill="#5a3206">${text}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
